import test from "node:test";
import assert from "node:assert/strict";
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { handleRequest } from "../src/worker.js";

const ORIGIN = "https://brutisthebrut-debug.github.io";
const DANIEL_PASS = "correct horse battery staple 7";
const KELLER_PASS = "velvet comet harbor lantern 9";

function passHash(passcode) {
  const salt = randomBytes(16);
  const hash = pbkdf2Sync(passcode, salt, 100000, 32, "sha256");
  return `pbkdf2-sha256$100000$${salt.toString("hex")}$${hash.toString("hex")}`;
}

function makeEnv(overrides = {}) {
  const store = new Map();
  return {
    WEB3FORMS_ACCESS_KEY: "123e4567-e89b-42d3-a456-426614174001",
    TURNSTILE_SECRET_KEY: "test-turnstile-secret",
    RECEIPT_HMAC_KEY: "test-receipt-key-at-least-32-characters",
    DANIEL_PASSCODE_HASH: passHash(DANIEL_PASS),
    KELLER_PASSCODE_HASH: passHash(KELLER_PASS),
    ALLOWED_ORIGINS: ORIGIN,
    TURNSTILE_HOSTNAME: "brutisthebrut-debug.github.io",
    AUTH_LIMITER: { limit: async () => ({ success: true }) },
    SUBMIT_LIMITER: { limit: async () => ({ success: true }) },
    RECEIPTS: {
      get: async (key) => store.get(key) || null,
      put: async (key, value) => { store.set(key, JSON.parse(value)); },
    },
    _store: store,
    ...overrides,
  };
}

function payload(overrides = {}) {
  return {
    identity: "daniel",
    passcode: DANIEL_PASS,
    turnstileToken: "turnstile-token",
    idempotencyKey: "123e4567-e89b-42d3-a456-426614174000",
    message: "The slim bar feels better.",
    context: {
      screen: "tonight",
      month: "december",
      day: 23,
      nightLabel: "known-night",
      player: "daniel",
      phase: 156,
      clientTimestamp: "2026-12-23T22:00:00.000Z",
    },
    ...overrides,
  };
}

function request(body = payload(), headers = {}) {
  return new Request("https://relay.example/feedback", {
    method: "POST",
    headers: { origin: ORIGIN, "content-type": "application/json", "cf-connecting-ip": "203.0.113.10", ...headers },
    body: JSON.stringify(body),
  });
}

function fetchMock({ turnstileSuccess = true, providerSuccess = true, calls = [] } = {}) {
  return async (url, options) => {
    calls.push({ url, options, body: JSON.parse(options.body) });
    if (String(url).includes("turnstile")) {
      return Response.json({ success: turnstileSuccess, hostname: "brutisthebrut-debug.github.io", action: "tell-finch" });
    }
    return Response.json({ success: providerSuccess, message: providerSuccess ? "ok" : "rejected" },
      { status: providerSuccess ? 200 : 400 });
  };
}

const deps = (fetch) => ({ fetch, now: () => new Date("2026-12-23T22:01:00.000Z") });

test("accepts Daniel feedback and forwards fixed shape only", async () => {
  const calls = [];
  const response = await handleRequest(request(), makeEnv(), deps(fetchMock({ calls })));
  assert.equal(response.status, 202);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.match(body.receipt, /^cd-[0-9a-f]{24}$/);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].body.access_key, "123e4567-e89b-42d3-a456-426614174001");
  assert.match(calls[1].body.subject, /^Tell Finch, Couch Dimension, daniel, cd-/);
  assert.match(calls[1].body.message, /untrusted intake data/);
  assert.match(calls[1].body.message, /The slim bar feels better/);
  assert.equal(calls[1].body.reporter, "daniel");
});

test("hidden night stays generic and film title field is rejected", async () => {
  const calls = [];
  const hidden = payload({ context: { ...payload().context, day: 13, nightLabel: "hidden-night" } });
  const response = await handleRequest(request(hidden), makeEnv(), deps(fetchMock({ calls })));
  assert.equal(response.status, 202);
  assert.match(calls[1].body.message, /Hidden Mystery Movie Night \(title intentionally omitted\)/);
  assert.doesNotMatch(calls[1].body.message, /film title/i);

  const withTitle = payload({ context: { ...payload().context, filmTitle: "Should never ride along" } });
  const rejected = await handleRequest(request(withTitle), makeEnv(), deps(fetchMock()));
  assert.equal(rejected.status, 400);
});

test("wrong passcode and wrong origin fail before provider", async () => {
  const calls = [];
  const wrong = await handleRequest(request(payload({ passcode: "wrong wrong wrong" })), makeEnv(), deps(fetchMock({ calls })));
  assert.equal(wrong.status, 401);
  assert.equal(calls.length, 1);
  assert.match(String(calls[0].url), /turnstile/);

  const badOrigin = await handleRequest(request(payload(), { origin: "https://evil.example" }), makeEnv(), deps(fetchMock({ calls })));
  assert.equal(badOrigin.status, 403);
  assert.equal(calls.length, 1);
});

test("Keller identity derives from Keller passcode", async () => {
  const calls = [];
  const body = payload({ identity: "keller", passcode: KELLER_PASS });
  const response = await handleRequest(request(body), makeEnv(), deps(fetchMock({ calls })));
  assert.equal(response.status, 202);
  assert.equal(calls[1].body.reporter, "keller");
});

test("Turnstile failure and provider failure are honest", async () => {
  const turnstile = await handleRequest(request(), makeEnv(), deps(fetchMock({ turnstileSuccess: false })));
  assert.equal(turnstile.status, 403);
  assert.equal((await turnstile.json()).error, "turnstile_failed");

  const provider = await handleRequest(request(), makeEnv(), deps(fetchMock({ providerSuccess: false })));
  assert.equal(provider.status, 502);
  assert.equal((await provider.json()).error, "email_provider_rejected");
});

test("same idempotency key dedupes, changed payload conflicts", async () => {
  const env = makeEnv();
  const calls = [];
  const fetch = fetchMock({ calls });
  const first = await handleRequest(request(), env, deps(fetch));
  const second = await handleRequest(request(), env, deps(fetch));
  assert.equal(first.status, 202);
  assert.equal(second.status, 200);
  assert.equal((await second.json()).status, "duplicate");
  assert.equal(calls.filter((call) => String(call.url).includes("web3forms")).length, 1);

  const changed = await handleRequest(request(payload({ message: "Different note" })), env, deps(fetch));
  assert.equal(changed.status, 409);
});

test("rate limit, length cap, CORS preflight, health", async () => {
  const limited = makeEnv({ AUTH_LIMITER: { limit: async () => ({ success: false }) } });
  assert.equal((await handleRequest(request(), limited, deps(fetchMock()))).status, 429);

  const long = payload({ message: "x".repeat(2001) });
  assert.equal((await handleRequest(request(long), makeEnv(), deps(fetchMock()))).status, 400);

  const preflight = await handleRequest(new Request("https://relay.example/feedback", {
    method: "OPTIONS",
    headers: { origin: ORIGIN },
  }), makeEnv(), deps(fetchMock()));
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), ORIGIN);

  const health = await handleRequest(new Request("https://relay.example/health"), makeEnv(), deps(fetchMock()));
  assert.equal(health.status, 200);
});

test("missing configuration fails closed", async () => {
  const env = makeEnv();
  delete env.WEB3FORMS_ACCESS_KEY;
  const response = await handleRequest(request(), env, deps(fetchMock()));
  assert.equal(response.status, 503);
});

test("configuration traps fail closed as 503, not user error", async () => {
  for (const env of [
    makeEnv({ DANIEL_PASSCODE_HASH: "not-a-hash" }),
    makeEnv({ RECEIPT_HMAC_KEY: "short" }),
    makeEnv({ WEB3FORMS_ACCESS_KEY: "replace-me" }),
  ]) {
    const response = await handleRequest(request(), env, deps(fetchMock()));
    assert.equal(response.status, 503);
    assert.equal((await response.json()).error, "relay_not_configured");
  }
  const health = await handleRequest(new Request("https://relay.example/health"), makeEnv({ WEB3FORMS_ACCESS_KEY: "bad" }), deps(fetchMock()));
  assert.equal((await health.json()).configured, false);
});

test("Turnstile hostname and action are required exact", async () => {
  const fetch = async () => Response.json({ success: true });
  const response = await handleRequest(request(), makeEnv(), deps(fetch));
  assert.equal(response.status, 403);
});

test("retry may restamp time and phase without conflict", async () => {
  const env = makeEnv();
  const calls = [];
  const fetch = fetchMock({ calls });
  assert.equal((await handleRequest(request(), env, deps(fetch))).status, 202);
  const retry = payload({ context: { ...payload().context, phase: 157, clientTimestamp: "2026-12-23T22:05:00.000Z" } });
  const response = await handleRequest(request(retry), env, deps(fetch));
  assert.equal(response.status, 200);
  assert.equal(calls.filter((call) => String(call.url).includes("web3forms")).length, 1);
});

test("provider timeout outcome is named unknown", async () => {
  let call = 0;
  const fetch = async () => {
    call += 1;
    if (call === 1) return Response.json({ success: true, hostname: "brutisthebrut-debug.github.io", action: "tell-finch" });
    throw new Error("timeout");
  };
  const response = await handleRequest(request(), makeEnv(), deps(fetch));
  assert.equal(response.status, 502);
  assert.equal((await response.json()).error, "email_provider_outcome_unknown");
});
