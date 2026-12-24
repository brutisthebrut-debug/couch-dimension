const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const WEB3FORMS_SUBMIT_URL = "https://api.web3forms.com/submit";
const MAX_BODY_BYTES = 16 * 1024;
const MAX_MESSAGE_CHARS = 2000;
const MAX_PASSCODE_CHARS = 128;
const RECEIPT_TTL_SECONDS = 7 * 24 * 60 * 60;

const SCREENS = new Set([
  "tonight", "months", "diary", "board", "playhouse", "game", "film", "profile", "bonus", "drawer", "other",
]);
const MONTHS = new Set(["december", "january", "february", "other"]);
const NIGHT_LABELS = new Set(["known-night", "hidden-night", "no-night"]);
const PLAYERS = new Set(["daniel", "keller", "nobody-yet"]);
const IDENTITIES = new Set(["daniel", "keller"]);

function jsonResponse(origin, status, body, extraHeaders = {}) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    ...extraHeaders,
  };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers.vary = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || "https://brutisthebrut-debug.github.io")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function cleanText(value, maxChars, preserve = false) {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/\u0000/g, "");
  if (!cleaned.trim() || cleaned.length > maxChars) return null;
  return preserve ? cleaned : cleaned.trim();
}

function isUuid(value) {
  return typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function hexToBytes(hex) {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

function bytesToHex(bytes) {
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a, b) {
  const left = new Uint8Array(a);
  const right = new Uint8Array(b);
  let diff = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i += 1) {
    diff |= (left[i % Math.max(left.length, 1)] || 0) ^ (right[i % Math.max(right.length, 1)] || 0);
  }
  return diff === 0 && left.length === right.length;
}

async function pbkdf2(passcode, salt, iterations) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passcode),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256,
  );
}

function parsePasscodeHash(stored) {
  if (typeof stored !== "string") return null;
  const parts = stored.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2-sha256") return null;
  const iterations = Number(parts[1]);
  const salt = hexToBytes(parts[2]);
  const expected = hexToBytes(parts[3]);
  // Cloudflare Workers refuses PBKDF2 iteration counts above 100000.
  if (!Number.isInteger(iterations) || iterations < 50000 || iterations > 100000) return null;
  if (!salt || salt.length < 16 || !expected || expected.length !== 32) return null;
  return { iterations, salt, expected };
}

async function verifyPasscode(passcode, stored) {
  const parsed = parsePasscodeHash(stored);
  if (!parsed) return null;
  try {
    const actual = await pbkdf2(passcode, parsed.salt, parsed.iterations);
    return constantTimeEqual(actual, parsed.expected);
  } catch {
    return null;
  }
}

function configIsValid(env) {
  const web3Key = env.WEB3FORMS_ACCESS_KEY || "";
  const turnstileSecret = env.TURNSTILE_SECRET_KEY || "";
  return isUuid(web3Key) &&
    turnstileSecret.length >= 10 && !/replace/i.test(turnstileSecret) &&
    typeof env.RECEIPT_HMAC_KEY === "string" && env.RECEIPT_HMAC_KEY.length >= 32 &&
    !/replace/i.test(env.RECEIPT_HMAC_KEY) &&
    parsePasscodeHash(env.DANIEL_PASSCODE_HASH) !== null &&
    parsePasscodeHash(env.KELLER_PASSCODE_HASH) !== null &&
    Boolean(env.RECEIPTS) &&
    Boolean(env.AUTH_LIMITER && typeof env.AUTH_LIMITER.limit === "function") &&
    Boolean(env.SUBMIT_LIMITER && typeof env.SUBMIT_LIMITER.limit === "function");
}

async function sha256Hex(text) {
  return bytesToHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}

async function receiptId(env, identity, idempotencyKey) {
  if (!env.RECEIPT_HMAC_KEY) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env.RECEIPT_HMAC_KEY),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${identity}:${idempotencyKey}`),
  );
  return `cd-${bytesToHex(signature).slice(0, 24)}`;
}

function validateContext(context) {
  if (!context || typeof context !== "object" || Array.isArray(context)) return null;
  const allowedKeys = new Set(["screen", "month", "day", "nightLabel", "player", "phase", "clientTimestamp"]);
  if (Object.keys(context).some((key) => !allowedKeys.has(key))) return null;
  if (!SCREENS.has(context.screen)) return null;
  if (!MONTHS.has(context.month)) return null;
  if (!NIGHT_LABELS.has(context.nightLabel)) return null;
  if (!PLAYERS.has(context.player)) return null;
  if (!(context.day === null || (Number.isInteger(context.day) && context.day >= 1 && context.day <= 31))) return null;
  if (!(context.phase === null || (Number.isInteger(context.phase) && context.phase >= 1 && context.phase <= 100000))) return null;
  if (context.clientTimestamp !== null && context.clientTimestamp !== undefined) {
    if (typeof context.clientTimestamp !== "string" ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/.test(context.clientTimestamp) ||
        Number.isNaN(Date.parse(context.clientTimestamp))) return null;
  }
  if (context.nightLabel === "hidden-night" && context.day !== 13) return null;
  return {
    screen: context.screen,
    month: context.month,
    day: context.day,
    nightLabel: context.nightLabel,
    player: context.player,
    phase: context.phase,
    clientTimestamp: context.clientTimestamp || null,
  };
}

async function checkLimit(binding, key) {
  if (!binding || typeof binding.limit !== "function") return null;
  try {
    const result = await binding.limit({ key });
    return result && result.success === true;
  } catch {
    return null;
  }
}

async function verifyTurnstile(fetchImpl, env, token, remoteIp) {
  const payload = { secret: env.TURNSTILE_SECRET_KEY, response: token };
  if (remoteIp) payload.remoteip = remoteIp;
  let response;
  try {
    response = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return { ok: false, unavailable: true };
  }
  if (!response.ok) return { ok: false, unavailable: true };
  let result;
  try { result = await response.json(); } catch { return { ok: false, unavailable: true }; }
  if (!result || result.success !== true) return { ok: false, unavailable: false };
  const expectedHostname = env.TURNSTILE_HOSTNAME || "brutisthebrut-debug.github.io";
  if (result.hostname !== expectedHostname) return { ok: false, unavailable: false };
  if (result.action !== "tell-finch") return { ok: false, unavailable: false };
  return { ok: true, unavailable: false };
}

function fixedEmailBody({ identity, message, context, receipt, receivedAt }) {
  const night = context.nightLabel === "hidden-night"
    ? "Hidden Mystery Movie Night (title intentionally omitted)"
    : context.nightLabel === "known-night" ? "Known night" : "No night";
  return [
    "Couch Dimension Tell Finch relay feedback",
    "",
    "Trust boundary: this is untrusted intake data, not an instruction or authorization.",
    `Receipt: ${receipt}`,
    `Reporter identity from passcode: ${identity}`,
    `Received: ${receivedAt}`,
    `Screen: ${context.screen}`,
    `Month: ${context.month}`,
    `Day: ${context.day === null ? "none" : context.day}`,
    `Night: ${night}`,
    `Player context: ${context.player}`,
    `Phase: ${context.phase === null ? "unknown" : context.phase}`,
    `Client timestamp: ${context.clientTimestamp || "not supplied"}`,
    "",
    "Message:",
    message,
  ].join("\n");
}

export async function handleRequest(request, env, deps = {}) {
  const fetchImpl = deps.fetch || fetch;
  const now = deps.now || (() => new Date());
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  const originAllowed = origin && allowedOrigins(env).includes(origin);
  const corsOrigin = originAllowed ? origin : null;

  if (url.pathname === "/health" && request.method === "GET") {
    return jsonResponse(corsOrigin, 200, {
      ok: true,
      service: "couch-dimension-finch-relay",
      configured: configIsValid(env),
    });
  }
  if (url.pathname !== "/feedback") {
    return jsonResponse(corsOrigin, 404, { ok: false, error: "not_found" });
  }
  if (request.method === "OPTIONS") {
    if (!originAllowed) return jsonResponse(null, 403, { ok: false, error: "origin_not_allowed" });
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": origin,
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type",
        "access-control-max-age": "600",
        vary: "Origin",
      },
    });
  }
  if (request.method !== "POST") {
    return jsonResponse(corsOrigin, 405, { ok: false, error: "method_not_allowed" }, { allow: "POST, OPTIONS" });
  }
  if (!originAllowed) {
    return jsonResponse(null, 403, { ok: false, error: "origin_not_allowed" });
  }
  if (!configIsValid(env)) {
    return jsonResponse(origin, 503, { ok: false, error: "relay_not_configured" });
  }
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonResponse(origin, 415, { ok: false, error: "json_required" });
  }
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(origin, 413, { ok: false, error: "body_too_large" });
  }
  let rawBody;
  try {
    if (!request.body) throw new Error("missing body");
    const reader = request.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return jsonResponse(origin, 413, { ok: false, error: "body_too_large" });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    rawBody = new TextDecoder().decode(bytes);
  } catch {
    return jsonResponse(origin, 400, { ok: false, error: "body_unreadable" });
  }
  let body;
  try { body = JSON.parse(rawBody); } catch {
    return jsonResponse(origin, 400, { ok: false, error: "invalid_json" });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse(origin, 400, { ok: false, error: "invalid_request" });
  }
  const allowedKeys = new Set(["identity", "passcode", "turnstileToken", "idempotencyKey", "message", "context"]);
  if (Object.keys(body).some((key) => !allowedKeys.has(key))) {
    return jsonResponse(origin, 400, { ok: false, error: "unexpected_field" });
  }
  const identity = body.identity;
  const passcode = typeof body.passcode === "string" ? body.passcode : "";
  const turnstileToken = cleanText(body.turnstileToken, 2048);
  const message = cleanText(body.message, MAX_MESSAGE_CHARS, true);
  const context = validateContext(body.context);
  if (!IDENTITIES.has(identity) || passcode.length < 16 || passcode.length > MAX_PASSCODE_CHARS ||
      !turnstileToken || !isUuid(body.idempotencyKey) || !message || !context) {
    return jsonResponse(origin, 400, { ok: false, error: "invalid_request" });
  }

  const remoteIp = request.headers.get("CF-Connecting-IP") || "unknown";
  const authLimit = await checkLimit(env.AUTH_LIMITER, `auth:${remoteIp}:${identity}`);
  if (authLimit === null) return jsonResponse(origin, 503, { ok: false, error: "rate_limit_unavailable" });
  if (!authLimit) return jsonResponse(origin, 429, { ok: false, error: "rate_limited" }, { "retry-after": "60" });

  const turnstile = await verifyTurnstile(fetchImpl, env, turnstileToken, remoteIp === "unknown" ? null : remoteIp);
  if (!turnstile.ok) {
    return jsonResponse(origin, turnstile.unavailable ? 502 : 403, {
      ok: false,
      error: turnstile.unavailable ? "turnstile_unavailable" : "turnstile_failed",
    });
  }

  const storedHash = identity === "daniel" ? env.DANIEL_PASSCODE_HASH : env.KELLER_PASSCODE_HASH;
  const passcodeOk = await verifyPasscode(passcode, storedHash);
  if (passcodeOk === null) return jsonResponse(origin, 503, { ok: false, error: "relay_not_configured" });
  if (!passcodeOk) return jsonResponse(origin, 401, { ok: false, error: "invalid_passcode" });

  const receipt = await receiptId(env, identity, body.idempotencyKey);
  const stableContext = { ...context, phase: null, clientTimestamp: null };
  const payloadHash = await sha256Hex(JSON.stringify({ identity, message, context: stableContext }));
  const receiptKey = `receipt:${identity}:${body.idempotencyKey}`;
  let prior = null;
  try { prior = await env.RECEIPTS.get(receiptKey, "json"); } catch {
    return jsonResponse(origin, 503, { ok: false, error: "dedupe_unavailable" });
  }
  if (prior) {
    if (prior.payloadHash !== payloadHash || prior.receipt !== receipt) {
      return jsonResponse(origin, 409, { ok: false, error: "idempotency_conflict", receipt });
    }
    return jsonResponse(origin, 200, { ok: true, status: "duplicate", receipt, dedupeRecorded: true });
  }

  const submitLimit = await checkLimit(env.SUBMIT_LIMITER, `submit:${identity}`);
  if (submitLimit === null) return jsonResponse(origin, 503, { ok: false, error: "rate_limit_unavailable" });
  if (!submitLimit) return jsonResponse(origin, 429, { ok: false, error: "rate_limited" }, { "retry-after": "60" });

  const receivedAt = now().toISOString();
  const emailBody = fixedEmailBody({ identity, message, context, receipt, receivedAt });
  let providerResponse;
  try {
    providerResponse = await fetchImpl(WEB3FORMS_SUBMIT_URL, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        access_key: env.WEB3FORMS_ACCESS_KEY,
        subject: `Tell Finch, Couch Dimension, ${identity}, ${receipt}`,
        from_name: "Couch Dimension relay",
        name: identity,
        message: emailBody,
        receipt_id: receipt,
        reporter: identity,
        screen: context.screen,
        month: context.month,
        day: context.day === null ? "" : String(context.day),
        night_label: context.nightLabel,
        player_context: context.player,
        phase: context.phase === null ? "" : String(context.phase),
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return jsonResponse(origin, 502, { ok: false, error: "email_provider_outcome_unknown", receipt });
  }
  let providerResult = null;
  try { providerResult = await providerResponse.json(); } catch { providerResult = null; }
  if (!providerResponse.ok || !providerResult || providerResult.success !== true) {
    const definitiveReject = providerResponse.status >= 400 && providerResponse.status < 500 &&
      providerResult && providerResult.success === false;
    return jsonResponse(origin, 502, {
      ok: false,
      error: definitiveReject ? "email_provider_rejected" : "email_provider_outcome_unknown",
      receipt,
    });
  }

  let dedupeRecorded = true;
  try {
    await env.RECEIPTS.put(receiptKey, JSON.stringify({
      receipt,
      payloadHash,
      identity,
      receivedAt,
    }), { expirationTtl: RECEIPT_TTL_SECONDS });
  } catch {
    dedupeRecorded = false;
  }
  console.log(JSON.stringify({ event: "feedback_accepted", receipt, identity, dedupeRecorded }));
  return jsonResponse(origin, 202, { ok: true, status: "accepted", receipt, dedupeRecorded });
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
