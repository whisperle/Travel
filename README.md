# Travel

Public entry point: https://whisperle.github.io/Travel/

This repository contains only the public landing page. It does not contain the private itinerary, member information, shared records, passwords, or the old private repository's history.

## Current deployment

GitHub Pages publishes `main` at the repository root. The page deliberately does not redirect automatically. Its visible link opens the existing password-protected handbook. That handbook currently uses `chatgpt.site`; removing an automatic redirect does not remove that hosting dependency or fix a network block at the destination.

The private handbook validates the shared password on the server and protects HTML, scripts, images, and data APIs with a signed seven-day session cookie. GitHub Pages is static hosting and cannot implement that server-side gate on its own. Do not replace it with a password embedded in this public repository or a JavaScript-only check.

## Moving the handbook

Keep the complete source, data export, and secrets private. Deploy and test the complete protected application on an approved server-capable host, copy and verify the shared database, then update the visible link and destination label in `index.html`. Keep the original service available until the new deployment passes login, anonymous-access, shared-data, and browser checks. Avoid operating two writable databases after cutover.

Do not publish the old `docs/` directory, private source, database exports, or historical commits here. The original private backup repository must remain private.

## Verification

`node --test tests/gateway.test.mjs` checks this public repository's entry page. A passing test or Pages deployment does not prove that the protected handbook is reachable from China. Mainland reachability requires real mainland networks; a simulated User-Agent or a foreign testing node cannot establish it.
