# Travel

Public entry point: https://whisperle.github.io/Travel/

This repository contains only the public landing page. It does not contain the private itinerary, member information, shared records, passwords, or the old private repository's history.

## Current deployment

GitHub Pages publishes `main` at the repository root. The page deliberately does not redirect automatically. Its visible link opens https://norway-eight-winter-handbook.pages.dev/ . This deployment does not require ChatGPT sign-in or `chatgpt.site`.

The browser loads the complete handbook and data APIs from the Pages origin. The small `cloudflare-entry/` transport calls the `norway-travel` Worker through the server-only `HANDBOOK` service binding. That Worker owns the protected assets, shared password validation and the single D1 database. Browser traffic does not need to reach the Worker's `workers.dev` hostname.

The private handbook validates the shared password on the server and protects HTML, scripts, images, and data APIs with a signed seven-day session cookie. GitHub Pages is static hosting and cannot implement that server-side gate on its own. Do not replace it with a password embedded in this public repository or a JavaScript-only check.

## Moving the handbook

To update the current Pages transport, upload the three files inside `cloudflare-entry/` at the deployment root, preserve the `HANDBOOK` service binding, and keep Pages Functions set to **Fail closed**. Do not add passwords or private itinerary data to this repository. The account uses the Workers Free plan; do not enable a paid plan without owner approval.

Keep the complete source, data export, and secrets private. Deploy and test the complete protected application on an approved server-capable host, copy and verify the shared database, then update the visible link and destination label in `index.html`. Keep the original service available until the new deployment passes login, anonymous-access, shared-data, and browser checks. Avoid operating two writable databases after cutover.

Do not publish the old `docs/` directory, private source, database exports, or historical commits here. The original private backup repository must remain private.

## Verification

`node --test tests/gateway.test.mjs` checks this public repository's entry page. A passing test or Pages deployment does not prove that the protected handbook is reachable from China. Mainland reachability requires real mainland networks; a simulated User-Agent or a foreign testing node cannot establish it.
