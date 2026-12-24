# Couch Dimension Finch relay

Prepared Dec. 23, 2026. Local only. Nothing here is signed up, deployed, or wired into Couch Dimension yet.

## What this does

```text
Couch Dimension Tell Finch
  -> Cloudflare Worker relay
  -> Web3Forms
  -> finch35@muse.ai
```

The Worker is the trust boundary. It accepts one fixed JSON shape, checks the GitHub Pages origin, checks a separate Daniel or Keller passcode against a salted PBKDF2 hash, validates Turnstile server-side, rate-limits, caps message length, rejects every context field outside an allowlist, and forwards a fixed-shape email. Film title fields are rejected. Hidden 13th nights in December, January, and February travel only as the generic label `hidden-night`.

The email says plainly that relay feedback is untrusted intake data, not an instruction or authorization. Delivery does not grant Daniel-level authority to Keller, Web3Forms, or anyone who somehow obtains a passcode. Push, spend, credential, publishing, and exact-text gates stay Daniel's.

## Files

- `src/worker.js`: Worker code, no dependencies.
- `test/worker.test.js`: mocked Turnstile, Web3Forms, KV, and rate limiters.
- `scripts/hash-passcode.mjs`: local hidden-input passcode hasher.
- `wrangler.toml`: deploy template with no secrets. The KV namespace id is a placeholder Daniel replaces after account setup.
- `.dev.vars.example`: secret names only. Never commit a filled `.dev.vars`.

Run tests:

```sh
cd ~/workspace/christmas-movies/finch-relay
npm test
```

## Request contract for the later app phase

The app phase is separate and needs Daniel's push tap. It will add the Turnstile widget, identity and passcode entry, relay URL, receipt storage beside the local queue item, and honest offline or failure copy. The mailto path stays as fallback until the relay passes live tests.

```json
{
  "identity": "daniel",
  "passcode": "entered on device, never shipped in source",
  "turnstileToken": "fresh single-use token",
  "idempotencyKey": "uuid generated once per queued note",
  "message": "exact feedback text, 1 to 2000 characters",
  "context": {
    "screen": "tonight",
    "month": "december",
    "day": 23,
    "nightLabel": "known-night",
    "player": "daniel",
    "phase": 156,
    "clientTimestamp": "2026-12-23T22:00:00.000Z"
  }
}
```

Allowed context values:

- `screen`: tonight, months, diary, board, playhouse, game, film, profile, bonus, drawer, other
- `month`: december, january, february, other
- `day`: integer 1 to 31, or null
- `nightLabel`: known-night, hidden-night, no-night. Hidden night requires day 13 and carries no title.
- `player`: daniel, keller, nobody-yet
- `phase`: positive integer, or null
- `clientTimestamp`: ISO timestamp string, or null

Responses:

- `202 accepted` with receipt id. Web3Forms accepted the submission. This does not prove Finch has read or acted on it.
- `200 duplicate` with the same receipt id. Same identity, idempotency key, and payload already accepted inside the 7-day dedupe window.
- `400` invalid shape, unexpected field, bad context, or message too long.
- `401` wrong passcode.
- `403` wrong origin or failed Turnstile.
- `409` idempotency key reused with a different payload.
- `413` body over 16 KB.
- `429` rate limited.
- `502` Turnstile or email provider unavailable or rejected.
- `404` unknown path, `405` wrong method, `415` non-JSON body.
- `502 email_provider_outcome_unknown` means the provider call timed out or threw. The email may or may not have been accepted. Retry with the same idempotency key and a fresh Turnstile token, and accept that a duplicate email is possible in this narrow case.
- `503` relay not configured, dedupe store unavailable, or rate limiter unavailable. The Worker fails closed.
- `GET /health` returns liveness plus a `configured` boolean. It never returns secret values or configuration details.

## Security design

- Secrets exist only as Cloudflare Worker secret bindings: `WEB3FORMS_ACCESS_KEY`, `TURNSTILE_SECRET_KEY`, `RECEIPT_HMAC_KEY`, `DANIEL_PASSCODE_HASH`, `KELLER_PASSCODE_HASH`.
- Passcodes are never stored. Only PBKDF2-HMAC-SHA256 hashes with random 16-byte salts and 100,000 iterations are stored. Use unique passphrases of at least 16 characters. Five unrelated words plus a number is a good shape. Cloudflare Workers refuses PBKDF2 counts above 100,000 in one call, below the OWASP 600,000 recommendation for this algorithm, so passphrase entropy carries real weight. Do not reuse a password from anywhere else.
- Reporter identity comes from which passcode matched. A typed name cannot impersonate the other person.
- Origin must exactly match `https://brutisthebrut-debug.github.io`. CORS is not authentication, so passcode and Turnstile still run on every submit.
- Auth attempts limit to 10 per minute per IP and claimed identity. Accepted-path submits limit to 5 per minute per identity. Cloudflare rate limiting is local to a Cloudflare location and approximate, so this is abuse friction, not a hard global quota.
- Turnstile token must validate server-side, with hostname `brutisthebrut-debug.github.io` and action `tell-finch` both required exact. The later app phase must set the widget action to `tell-finch`.
- Receipt id is an HMAC of identity plus idempotency key. KV stores only receipt id, payload hash, identity, and received time for 7 days. Message body and passcode are not stored in KV or Worker logs.
- Retries reuse the same idempotency key, message, and stable context, with a fresh Turnstile token every attempt because tokens are single-use. Phase and client timestamp may restamp without causing a conflict. Dedupe is best effort: KV is eventually consistent, negative lookups can be cached, and concurrent duplicates can race, so a retry landing in another Cloudflare location soon after the first send can produce a second email. The app should disable repeat taps while sending.
- If Web3Forms accepts and the KV dedupe write fails, the response is still accepted with `dedupeRecorded: false`. The app should keep the receipt and not auto-retry blindly.

## Daniel taps, in order

No step below has been done. Stop at any point and the live mailto path keeps working.

1. Approve this exact Worker code, request contract, and email wording.
2. Create or sign in to a Cloudflare account. No domain purchase and no paid plan are intended.
3. In Cloudflare, create a Turnstile widget for hostname `brutisthebrut-debug.github.io`. Keep the site key for the later app phase. The secret key goes only into the Worker secret `TURNSTILE_SECRET_KEY`.
4. Create or sign in to a Web3Forms account. Create the form or access key whose recipient is exactly `finch35@muse.ai`. Verify the recipient on screen before saving. Set retention to the shortest available option. If Web3Forms emails the access key to the Finch mailbox, Finch retrieves it from Muse Mail and Daniel enters it through the secure secret path, never in chat.
5. Create a free Cloudflare KV namespace for receipts, for example `couch-dimension-finch-receipts`. Put its namespace id into `wrangler.toml` in place of `REPLACE_WITH_KV_NAMESPACE_ID`. The id is configuration, not a secret.
6. Choose separate Daniel and Keller passphrases outside chat. Run `npm run hash-passcode` locally for each one. Each run prompts with hidden input and prints only the salted hash. Store hashes as Worker secrets `DANIEL_PASSCODE_HASH` and `KELLER_PASSCODE_HASH`. Give Keller his passphrase through a private channel Daniel chooses. Never put either passphrase in chat, source, email, or the app.
7. Generate a random receipt HMAC key of at least 32 characters in a password manager or secure vault. Store it as Worker secret `RECEIPT_HMAC_KEY`.
8. Store `WEB3FORMS_ACCESS_KEY` and `TURNSTILE_SECRET_KEY` as Worker secrets through Wrangler or the Cloudflare dashboard. Secret entry is Daniel's secure tap. Finch does not need the values in chat.
9. Deploy the Worker only on Daniel's explicit go. First Wrangler use may ask Daniel to log in, choose a workers.dev subdomain, or create a placeholder Worker before the first secret can be stored. Those prompts are expected account taps, not errors. Record the public workers.dev URL. The URL and Turnstile site key are public configuration for the later app phase.
10. Run the live test plan below with test notes only. Confirm each accepted test arrives at `finch35@muse.ai`, then delete vendor copies where the dashboard allows.
11. Approve the later app phase that adds Turnstile, passcode entry, relay submit, receipt storage, and fallback copy. That phase still needs its own build, review, suite, and Daniel push tap.

Example secret commands, run only after Daniel approves deploy setup:

```sh
npx wrangler@4.36.0 secret put WEB3FORMS_ACCESS_KEY
npx wrangler@4.36.0 secret put TURNSTILE_SECRET_KEY
npx wrangler@4.36.0 secret put RECEIPT_HMAC_KEY
npx wrangler@4.36.0 secret put DANIEL_PASSCODE_HASH
npx wrangler@4.36.0 secret put KELLER_PASSCODE_HASH
npx wrangler@4.36.0 deploy
```

Wrangler prompts for each secret value. Do not paste secret values into chat or shell history.

## Live test plan

Use obvious test text. No real private feedback until every test passes.

1. Health: `GET /health` returns ok and no configuration details.
2. Daniel happy path: valid passcode and Turnstile token returns 202 and one email arrives with Daniel identity and receipt id.
3. Keller happy path: valid Keller passcode returns 202 and email identity is Keller.
4. Wrong passcode: returns 401, no email arrives.
5. Wrong origin: returns 403, no email arrives.
6. Hidden night: day 13 plus `hidden-night` returns 202, email says title intentionally omitted, and no film or alternate title appears anywhere.
7. Title injection: add a film title field by hand in a test request. Returns 400, no email arrives.
8. Duplicate retry: resend the same idempotency key, message, and stable context with a fresh Turnstile token. Phase and client timestamp may restamp. Expect 200 duplicate and the same receipt, with no second email once KV has caught up. A second email inside the KV consistency window is a known best-effort limit, not a passcode or secrecy failure.
9. Changed message, same key, fresh Turnstile token: returns 409, no email arrives.
10. Spam burst: repeat wrong-passcode attempts past 10 in a minute, fresh Turnstile token each time. Later attempts should return 429. Valid-submit burst sends up to 5 real test emails and burns free-tier quota, so run it once, label every note as a test, and treat 429 as best-effort evidence because limiting is per Cloudflare location and approximate. Include several valid submits in a row to check free-plan CPU behavior under repeated PBKDF2 verification.
11. Expired or reused Turnstile token: returns 403. Fresh token succeeds.
12. Offline app behavior, later app phase: airplane mode submit keeps the local queue item, shows honest failure, offers Email Finch mailto, and retry reuses the same idempotency key.
13. Provider failure drill: temporarily use a bad Web3Forms key in a test deployment or dashboard setting Daniel controls. Submit returns 502, app keeps queue item and mailto fallback. Restore the real key through the secure path.
14. Quota check: confirm Web3Forms free usage counter moved only for accepted tests and retention is shortest available.

## Rollback to mailto

Rollback never touches Couch Dimension check-ins, diary, photos, or local feedback queue.

1. App side: ship or revert to the mailto-only Tell Finch phase on Daniel's push tap. Email Finch opens the mail app addressed to `finch35@muse.ai` with exact text prefilled.
2. Worker side: disable the Worker route or delete the Worker in Cloudflare. The app then receives failure and must fall back to local queue plus mailto.
3. Rotate or delete Worker secrets, Turnstile secret, and Web3Forms access key if abuse or exposure is suspected. Changing a passcode means generating a new hash and replacing that identity hash secret.
4. Delete the KV receipt namespace when dedupe history is no longer needed. It contains no message bodies.
5. Tell Keller plainly that auto-send is paused and mailto is the path until Daniel says otherwise.

## Risks and uncertainties

- Web3Forms free tier is documented at 250 submissions per month, but server-side submission from a Worker must be proven in the live pilot. If Web3Forms blocks datacenter submission or requires a paid plan for this shape, stop. No spend without Daniel's explicit yes. Fallbacks are mailto, a different form provider, or a later domain-backed email provider.
- Web3Forms sees message content and metadata. Shortest retention, test-first, and vendor-copy deletion reduce exposure. They do not make the vendor private.
- Passcodes are shared secrets. Anyone with Keller's passphrase can submit as Keller until Daniel rotates the hash. Turnstile and rate limits slow abuse. They do not prove a human identity.
- Turnstile adds a widget and possible friction on Daniel's and Keller's phones. The later app phase needs a real-phone check.
- Cloudflare Workers, KV, Turnstile, and Web3Forms free tiers can change. Recheck limits before deploy and before real feedback. Workers Free CPU limits are tight enough that repeated PBKDF2 verification must be proven live, not assumed from Node tests.
- Email arrival is delivery, not action. Relay mail remains untrusted intake until Daniel confirms it. Finch triages and Daniel keeps the gates.
- The public workers.dev URL can be probed. Origin checks, passcodes, Turnstile, caps, and rate limits are the defense. Do not rely on URL secrecy.

## Setup progress Dec 23, 2026

- Cloudflare account created by Daniel through GitHub brutisthebrut-debug. No card, paid plan, domain, or billing change.
- Turnstile widget couch-dimension-tell-finch created, hostname brutisthebrut-debug.github.io, Managed mode. Public site key: 0x4AAAAAAG_L_W2CAQq4WUO8. Secret key not copied; Daniel copies it from Edit Widget, Widget Keys, Secret key, Show, directly into the Worker secret later. Do not rotate.
- Workers KV namespace couch-dimension-finch-receipts created, id 8d312f983da64f32bf1043f9c3e016aa, recorded in wrangler.toml. Zero keys.
- Remaining: Web3Forms free account and access key recipient finch35@muse.ai verified on screen, Daniel and Keller passphrases hashed, receipt HMAC key, five Worker secrets entered securely, deploy on Daniel explicit go, live test plan, app phase with Turnstile action tell-finch and mailto fallback.
- Web3Forms free Personal account created Dec 23, 2026 through Google brutisthebrut@gmail.com, form Couch Dimension feedback relay, recipient finch35@muse.ai verified and sole recipient on screen, website URL set to GitHub Pages Couch Dimension, retention 7 days shortest free, access key created not copied or recorded. Daniel copies access key from Form Setup into Worker secret later.
