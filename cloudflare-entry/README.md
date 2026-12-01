# Pages entry transport

Deploy `_worker.js`, `_routes.json`, and `index.html` at a Cloudflare Pages project's root. This is an advanced-mode Pages Worker, not a static password check. Bind the existing protected `norway-travel` Worker as `HANDBOOK`, and select Fail closed for quota exhaustion. The fallback HTML contains no private travel information.

The service binding carries requests internally; visitors do not fetch `workers.dev`. All password checks, private content, and shared-data operations remain in the protected Worker and its single database. The entry owns no passwords or session-signing keys. Its origin check rejects cross-site write requests before the server-side handoff.
