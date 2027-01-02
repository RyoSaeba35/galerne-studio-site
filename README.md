# galernestudio.com

Static site for Galerne Studio, built with Astro. EN at `/`, FR at `/fr`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Before going live: fill in

| File | What |
|---|---|
| `public/app-ads.txt` | Replace `pub-XXXXXXXXXXXXXXXX` with your AdMob publisher ID |
| `src/data/terms.ts` | `mediator` (consumer mediator name + URL) once you have signed up with one |
| `src/data/privacy.ts` | Check the ads section matches each app (AdMob + consent form, "privacy options" entry in the app) |
| `src/data/apps.ts` | Optional: screenshots for app pages |

## Deploy on Cloudflare Pages

1. Push this folder to a GitHub repo (e.g. `galerne-studio-site`).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. After the first deploy: project > Custom domains > add `galernestudio.com` and `www.galernestudio.com`.
5. Redirect `www` to the bare domain: Rules > Redirect Rules > `www.galernestudio.com/*` to `https://galernestudio.com/${1}` (301).

Every `git push` to `main` redeploys automatically.

## Email (contact@galernestudio.com)

Cloudflare dashboard > galernestudio.com > Email > Email Routing > enable, then add a rule
`contact@galernestudio.com` forwarding to your inbox. Free, takes 2 minutes.

## Project form ("Work with us")

The form posts to `/api/contact`, handled by `worker/index.ts`, which emails each request to you
through Cloudflare Email Routing (free). Reply-To is set to the client, so you just hit Reply.

1. Email Routing must be enabled on galernestudio.com (see above), and your real inbox must be a
   verified destination address (Email > Email Routing > Destination addresses).
2. Tell the worker where to send requests (kept out of the repo):
   `npx wrangler secret put CONTACT_TO` and enter that verified inbox.
3. Deploy: `npm run build && npx wrangler deploy` (or push, if the Git integration builds with `npx wrangler deploy`).
4. Optional anti-spam with Cloudflare Turnstile (free): Cloudflare > Turnstile > Add widget for
   galernestudio.com, paste the site key in `turnstileSiteKey` in `src/i18n.ts`, then
   `npx wrangler secret put TURNSTILE_SECRET`. Without it, a honeypot field and a 5-per-minute
   rate limit per IP are already active.

Test locally: `npm run build && npx wrangler dev --var CONTACT_TO:you@example.com`, then submit the
form. Emails are written to `.wrangler/tmp/email/` instead of being sent.

## After deploy

- Check https://galernestudio.com/app-ads.txt loads as plain text.
- In Play Console, set the website of each app's store listing to `https://galernestudio.com`
  (AdMob reads app-ads.txt from that domain). Allow a few days for AdMob to re-crawl.
- Fidèle privacy policy URL in Play Console: `https://galernestudio.com/privacy/fidele`
  (replaces the GitHub Pages one). Kotoba Ciphers: `https://galernestudio.com/privacy/kotoba-ciphers`.
  Kioku: `https://galernestudio.com/privacy/kioku`.
- Terms of service URL (Play Console trader declaration, per app): `https://galernestudio.com/terms/fidele`,
  `https://galernestudio.com/terms/kotoba-ciphers`, `https://galernestudio.com/terms/kioku`.

## Souffle

- Play Console > App content > Privacy policy: `https://galernestudio.com/privacy/souffle`
- Data deletion URL (Data safety form): `https://galernestudio.com/privacy/souffle#delete-account`
- Terms of service: `https://galernestudio.com/terms/souffle` (fair use: `#fair-use`, withdrawal: `#withdrawal`)
- Logging policy: `https://galernestudio.com/privacy/souffle#logging`
- Keep the limits in `src/data/terms-souffle.ts` in sync with the server's environment variables.
- When Souffle is public on Google Play, uncomment `playUrl` in `src/data/apps.ts`.

## Tallika

- Play Console > App content > Privacy policy: `https://galernestudio.com/privacy/tallika`
- Data deletion info (Data safety form): `https://galernestudio.com/privacy/tallika#delete-data`
- Terms of service: `https://galernestudio.com/terms/tallika`
- Data safety: no data collected, no data shared (everything stays on the device).
- When Tallika is public on Google Play, uncomment `playUrl` in `src/data/apps.ts` with the final application ID.

## Pintsu

- App Store Connect: privacy policy `https://galernestudio.com/privacy/pintsu`, support URL `https://galernestudio.com/apps/pintsu`,
  marketing URL `https://galernestudio.com/apps/pintsu`. These are the defaults in Pintsu's `asc_localize.py`.
- App Store Connect > App Privacy: photos stay on the device, but the ad SDKs collect data (identifiers, approximate location, usage data).
  Declare it from the disclosure pages of LevelPlay, AdMob and Unity Ads. Do not answer "Data Not Collected".
- Play Console > App content > Privacy policy: `https://galernestudio.com/privacy/pintsu`
- Data deletion info (Data safety form): `https://galernestudio.com/privacy/pintsu#delete-data`
- Data safety: same as above. Do not answer "no data collected".
- Terms of service: `https://galernestudio.com/terms/pintsu`
- Store listing website: `https://galernestudio.com/apps/pintsu`

## Karui

- Play Console > App content > Privacy policy: `https://galernestudio.com/privacy/karui`
- Data deletion info (Data safety form): `https://galernestudio.com/privacy/karui#delete-data`
- Terms of service: `https://galernestudio.com/terms/karui` (withdrawal: `#withdrawal`, Karui Pro: `#pro`)
- Store listing website: `https://galernestudio.com/apps/karui`
- Data safety: files never leave the phone, but the ad SDKs collect data (device or other IDs, approximate location, app interactions).
  Declare it from the data disclosure pages of LevelPlay, AdMob and Unity Ads. Do not answer "no data collected".
- Keep the numbers in `src/data/terms-karui.ts` in sync with the app (price, 30-day trash, 3-day unlock, 3 free groups).
- When Karui is public on Google Play, uncomment `playUrl` in `src/data/apps.ts` and remove "Coming soon" / "Bientôt" (two places).

## Ippo

- Play Console > App content > Privacy policy: `https://galernestudio.com/privacy/ippo` (also opened from the app).
- App Store Connect: privacy policy `https://galernestudio.com/privacy/ippo`, support and marketing URL `https://galernestudio.com/apps/ippo`.
- Data deletion info (Data safety form): `https://galernestudio.com/privacy/ippo#delete-data`
- Terms of service: `https://galernestudio.com/terms/ippo` (withdrawal: `#withdrawal`, Ippo Premium: `#premium`)
- Data safety and App Privacy: notes and progress never leave the phone, but the ad SDKs collect data (device or other IDs, approximate location,
  app interactions). Declare it from the data disclosure pages of LevelPlay, AdMob and Unity Ads. Do not answer "no data collected".
- Keep `src/data/terms-ippo.ts` in sync with the app (what a video unlocks, what Premium includes).
- When Ippo is public, uncomment `playUrl` and `appStoreUrl` in `src/data/apps.ts` and remove "Coming soon" / "Bientôt" (two places).

## Adding an app

Add an entry in `src/data/apps.ts` (home page counters update automatically). To give it a page on this site, set `hasPage: true`, add an
`appPages` entry, a policy in `src/data/privacy.ts` and an entry in `termsApps` in `src/data/terms.ts`. Pages are generated automatically.
