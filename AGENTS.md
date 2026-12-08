<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


## Verified architecture and operating rules (2026-09-10)

- Next.js 16.2.9 uses async route params/cookies. Read installed Next docs before changes. Page modules cannot export arbitrary UI components; put shared admin UI in components/admin.
- Use the Webpack dev/build scripts. The local Turbopack build spawned excessive workers during this audit.
- Reservation creation, booking commit, and rescheduling must share Session inventory locks. Booking commit also locks Reservation; discount resources lock voucher before promo. Preserve this order to avoid deadlocks.
- Never trust a browser discount amount. Contact checkout validates and reserves voucher/promo availability, stores payableCents, and updates the PaymentIntent. The webhook verifies received amount/currency and intent ownership.
- A failed card attempt does not cancel a hold. Partial refunds do not release all seats. Late payments must recheck capacity and require reconciliation when inventory is unavailable.
- Admin, customer, and booking-view JWTs have separate audiences. A short booking reference alone must never reveal passenger details.
- Empty CMS results mean unpublished/empty content. Bundled tour/blog fallback is opt-in via CONTENT_DEMO_MODE=true.
- Integration tests run only against localhost kiwi_journeys_audit_test. Never use seed or destructive verification against an existing operational database. External notification/payment credentials are cleared by the integration runner.
- Production start applies migrations only, never seed. Seed is an explicit bootstrap operation that can overwrite existing data.
- A successful build or health route is not proof of payment/email delivery. Validate external services in test mode before launch; never log or request pasted secrets.
- Verification artifacts and remaining limitations are recorded in outputs/audit/REPORT.md.

- Booking, voucher activation, and full-refund email jobs must be created in the same database transaction as the state change. Payloads and provider idempotency keys are immutable. Do not restore fire-and-forget email sending.
- Email workers use SKIP LOCKED claims and lease tokens, at most eight attempts within 23 hours of the first attempt. Missing configuration preserves attempt counts. Configure deliver-emails every minute; inspect /admin/operations for stopped jobs and payment issues.
- This local PostgreSQL instance uses Asia/Kolkata. Prisma DateTime columns are UTC timestamp-without-timezone: raw SQL comparisons and database defaults for operational jobs must explicitly use `now() AT TIME ZONE 'UTC'`. Comparing against plain NOW() made fresh worker leases appear expired.
- A refund request is not a completed refund. Only a confirmed full charge refund releases seats; partial refunds require review. Retrieve current Stripe charge state when processing delayed payment-success events or retrying paid bookings.

## Deployment shape and scheduling (verified 2026-09-18)

- Production is Railway (project `zealous-rejoicing`, services `kiwi-journeys` + `Postgres`), deployed from `main` with `npm start`, which applies migrations. The `.vercel/` link and `vercel.json` are leftovers from an earlier host; Railway is authoritative. Do not re-add crons to `vercel.json`.
- Railway schedules cron per service, so a single-service deployment has no cron. The jobs run from `src/instrumentation.ts`, which calls the app's own `/api/cron/*` routes over loopback with `CRON_SECRET`, gated on `ENABLE_INTERNAL_CRON=true`. Every job is now replica-safe: notification jobs claim rows and queue emails through `enqueueUniqueEmails` with ids such as `reminder-24h-<bookingId>`, `survey-<bookingId>`, `recovery-<reservationId>` and `loyalty-<customerId>`, so repeated or overlapping runs add nothing. Before this fix, hourly reminders over 4-hour windows sent each reminder about 4 times, and daily surveys over a 2-day window sent twice. API rate limits are still process-local.
- The app is one long-lived process, not per-request serverless functions. Prisma `connection_limit` must reflect that; a pool of 1 serializes the whole site and lets one slow checkout stall `/api/health` into a restart loop.
- Never hold a pooled connection across an external API call. Compute and persist inside the transaction, then call Stripe after it commits; the webhook's amount check is what makes that ordering safe.
- Missing Stripe/Resend credentials do not crash the app, they silently downgrade it (`/api/reservations` answers 503, email queues but never sends). `register()` logs every missing setting at boot and `/api/health` reports `payments`/`webhook`/`email`/`scheduler` so the degraded state is visible.

## Inventory and capacity

- `POST /api/reservations` is the only unauthenticated endpoint that takes inventory; it holds seats and opens a PaymentIntent, so it must stay rate limited.
- Migration `20260918105325_add_vehicle_fleet` overwrote every `Tour.capacityPerDeparture` with its assigned vehicle's seat count, in both directions, and the original values are gone. `Session.capacity` on already-scheduled departures is the only surviving record of the pre-migration values — `scripts/vehicle-migration-report.mjs` reads it to report what changed. Any future check written against `Tour.capacityPerDeparture` alone compares the new value with itself and reports nothing.
- Bearer values (booking references, gift voucher codes, loyalty promo codes, upload filenames) come from `src/lib/codes.ts`, which uses the OS CSPRNG. Do not reintroduce `Math.random()` for these.
- Stored upload extensions are derived from the validated MIME type, never from the client-supplied filename.

## Whole-site review (2026-09-23)

- Next.js is now pinned to 16.3.6 after the dependency audit found image-optimizer and other advisories in 16.2.9. Keep Webpack builds and consult the installed docs. Three high audit entries remain in the Prisma CLI → @prisma/config → deepmerge-ts chain; do not use `npm audit fix --force`, which proposes downgrading Prisma to 6.12.0.
- Tour filters derive from `useSearchParams`; native history replacement keeps filtering client-side and preserves browser back/forward navigation. Treat incoming filter values as untrusted; unknown price bands fall back to all prices.
- Sold-out dates remain selectable when a real tour ID exists. The customer chooses a specific departure before joining its waitlist, and the API validates that departure belongs to the active tour and is in the future.
- Waitlist notification availability subtracts active, unexpired reservation `seats` as well as confirmed bookings. An available entry is claimed (`updateMany where notified=false`) and its email queued via `enqueueEmails` in one transaction; deliver-emails sends it with retries and an idempotency key. `notified` therefore means "queued".
- Reveal wrappers must render visible server HTML and honor reduced motion without hydration. The hero video is requested on scrolling, preserving the initial poster load.
- Keep the public loading placeholder at least a viewport tall: a half-height placeholder exposed the footer before streamed content arrived, causing measured CLS 0.305. The full-viewport placeholder measured CLS 0 in the follow-up lab run.
- The existing cancellation terms and FAQ require more than 72 hours for a full refund; promotional copy must not promise 48 hours.
- `scripts/audit-browser.mjs` runs only against localhost, intercepts waitlist writes, and saves screenshots plus axe results under `outputs/audit/2026-09-23`. Audit-only Playwright/axe dependencies can be installed outside the project via `AUDIT_TOOLS`; no real messages or payments are needed for these checks.
- Full review and launch limitations: `docs/audits/2026-09-23.md`. Live Railway health reported missing payment, webhook, and email configuration during this review; local tests are not proof of provider delivery.
- Design direction: the user explicitly rejects a generic AI-generated appearance. Favor real CMS tour photography, open listings, practical copy, and restrained ruled sections. Avoid decorative blobs, excessive pill badges, rounded testimonial cards, invented proof, and repeated promotional color bands. Preserve brand assets and booking clarity; category imagery should come from a published tour in that category when available.

- The user selected https://travelnextlvl.de/en as the primary visual reference on 2026-09-23. The homepage now uses Barlow Condensed for its cinematic hero, existing CMS photography/video, and a field-guide tour index. Keep homepage styles in HomeEditorial.module.css so they do not leak into checkout/admin. Retain the server-rendered booking links, deferred video, reduced-motion behavior, and newsletter form. The Node hero SSR test stubs CSS-module loading; the production build verifies actual styles.

- The homepage carriage-window reveal is driven by one normalized `--journey-progress` value on the hero. Keep its frame geometry independent of video loading, retain the poster on failure, and reset progress to zero for reduced motion. `scripts/audit-window.mjs` verifies viewport expansion and reduced motion at 390/1440px without external writes.

- The user replaced the postcard concept with a carriage window: upright rounded metallic surround, subtle glass reflection, understated adjacent headline. Frame, reflection and radius recede with scroll; do not imply that the operator sells rail tours.

- Window-scene choices derive only from published tours passed by the homepage. Keep each image paired with its actual tour URL and expose selection with aria-pressed. Rebind video listeners when returning to the first view after another scene has unmounted the video.

- The user rejected a floating window over a dark gradient. The opening must read as a carriage interior: warm panelled wall, recessed frame, sill and restrained seat edge. Solid navigation remains legible over both wall and expanded scenery; preserve the reduced-motion static interior.

- Explicit window-scene selection disables the introductory video so it cannot overwrite the selected photo. Reveal progress uses the actual sticky frame height, not the viewport height, because short phones need a taller readable scene. Keep scene controls below the glass and validate 375×667 as well as larger screens.

- The carriage backdrop is a generated interior material study (`public/images/brand/carriage-interior.webp`), not an operator vehicle photograph. Keep actual published destination photography in the separate interactive window. Desktop copy must stay above the seat/timber region; mobile uses a light lower fade for contrast.

## Functional CMS review (2026-09-25)

- The operator offers same-day outings, including half-day products. Do not reintroduce multi-day promotions or overnight-only Tekapo stargazing upgrades. Preserve accurate half-day durations. The explicit local content correction is `scripts/correct-day-trip-content.mjs`; it backs up data and refuses changes when affected bookings/holds exist.
- CMS tour and price edits must use one transaction. Booked price options cannot be deleted; surface the error and preserve the whole prior tour. Settings JSON must validate syntax and structure on the server before any write; never silently replace malformed JSON with empty arrays/objects.
- Admin media and promo-code lists need fixtures with records in browser tests. Event handlers in their server components were hidden by empty-state testing; use client components for input selection and deletion confirmation.
- Next's production public-file manifest does not automatically expose newly written uploads. `/uploads/[filename]` serves validated image filenames immediately; this does not provide persistent storage across Railway redeploys.
- Operator departure cancellation uses `cancelDeparture`: lock Session, update status and enqueue deduplicated notices atomically. It does not issue refunds. Never promise a completed or automatically initiated refund in that notice.
- `scripts/audit-cms.mjs` runs actual CMS mutations only against localhost `kiwi_journeys_audit_test`, starts port 3102, clears provider/storage credentials and disables the scheduler. Coverage and remaining provider requirements: `docs/audits/2026-09-25-functional-cms.md`.

## Public page design direction (2026-09-25)

- The other public pages now share `PageHero.module.css`: light split layout, condensed type, local landscape image, restrained caption. Avoid returning to dark green gradient banners and large white serif titles on every page. Different pages should use relevant existing or published-tour imagery, not the same Tekapo photo everywhere.
- Keep destination, FAQ, journal, contact, voucher and private-tour content in open ruled layouts rather than repeated rounded card shells. Preserve clear cards/controls where an actual booking, checkout or account task needs grouping.
- `scripts/audit-pages-visual.mjs` captures 17 representative routes at 390/1440px and checks status, one H1 and horizontal overflow. A full-page screenshot may show unloaded lazy images below the viewport; scroll to verify a specific image before reporting it broken.
- Tour detail must not promise 48-hour full refunds; existing terms require more than 72 hours. Vehicle capacities vary by departure, so do not promise a universal 16-guest maximum. Avoid unverified stars, guaranteed port return and instant provider confirmation copy.

## Site-wide design system pass (2026-09-25)

- One type system: Barlow Condensed (`--font-display`) for page/section titles and big numerals, Geist for everything else. Fraunces is no longer loaded; the `font-serif` utility is kept across 45 files but `--font-serif` now resolves to Geist. Do not reintroduce a serif.
- Controls are near-square: `--radius-lg/xl/2xl` tokens are 2–4px and `a/button/input.rounded-full` is overridden to 2px in globals.css. `rounded-full` on spans (dots, step markers) stays round. `--color-brand-600/700` are the homepage ink greens (#203c33 / #315445 hover).
- Tour detail uses `components/TourDetail.module.css`: split hero (copy + full-height `Gallery`), numbered ruled sections, sticky ruled booking panel, mobile price bar. `Gallery` now fills its parent; give it a sized container.
- Long-form pages (About, Sustainability) use `EditorialSection` + `editorial.wrap/prose/list/figures`. Prefer it over new `max-w-3xl` article blocks.
- Every `PageHero` takes a distinct high-resolution published-tour photo plus an accurate `caption`. Several `/images/general/*` files are 387–445px wide and look soft as heroes; use `/images/tours/*` originals (1900px+). Verify the photo before captioning it — filenames are opaque Wix hashes.
- The carriage backdrop's timber post occupies the left ~5% of the image; desktop hero copy is offset past it.
- The footer has no top margin and opens with a condensed "Pick a day" sign-off band; pages supply their own bottom padding.
- The desktop header hides the CMS nav's "/" item (the logo is home). Nav contents and About stats (`≤16 guests`, `100%`, `365`) are CMS data, not code; the `≤16` stat conflicts with the vehicle-capacity rule above and needs the owner to change it in admin.
- Homepage testimonials no longer render star glyphs.
- Next 16 streams page metadata to non-bot user agents, so curl/Lighthouse see no `<meta name="description">` on dynamic pages while Googlebot gets it in the head. Lighthouse's SEO 92 on tour detail is this artifact, not missing metadata.
- Restarting the preview: the process title is `next-server`, so `pkill -f "next start"` misses it and a stale server keeps serving a rebuilt `.next` without CSS. Kill by port (`lsof -tiTCP:3101 -sTCP:LISTEN | xargs kill`).
- `scripts/audit-pages-visual.mjs` accepts `AUDIT_OUT`. Record: `docs/audits/2026-09-25-design-system.md`.
- Short task pages (account login, booking lookup, voucher success, 404) use `components/TaskShell.tsx`. The root `app/not-found.tsx` wraps the public 404 in the public layout so unknown URLs keep the header and footer; `audit-cms.mjs` asserts the 404 heading "Off the map".
- The booking page is a two-step layout (01 Date, 02 Time & guests) with a summary strip. Scarcity copy is factual ("3 seats left"), never exclamatory.
- On public pages, muted text is `text-foreground/75` minimum and green text is `brand-700`; lighter values failed axe contrast. macOS `sed` ignores `\b`, so use `perl -pi` for word-boundary codemods.
- Local `.env` Stripe/Resend values are placeholders. The booking widget is verified up to the reservation request (intercepted); a real test-mode payment needs real Stripe test keys.
- Motion layer: `globals.css` defines `.sd-clip`, `.sd-rise` and `.sd-rule`, pure-CSS scroll-driven animations inside `@supports (animation-timeline: view())` plus `prefers-reduced-motion: no-preference`. They animate transform/clip-path only, never opacity, so content stays visible without support. Don't animate `img` transform inside `.sd-clip`: it overrides the card hover zoom.
- Route transitions use React `<ViewTransition>`: the public `<main>` has `default="page-fade"`, and tour photos share `name="tour-photo-{slug}"` (`share="morph"`) between `TourCard` and the tour detail media. Names must stay unique per page.
- Homepage destinations are `components/DestinationDirectory.tsx` (client): the photo follows hover/focus, and server HTML shows the first place.
- The homepage LCP is the window hero photo (`fetchPriority="high"`, mobile `sizes` 92vw). Unthrottled render is ~0.5s; Lighthouse's simulated mobile LCP stays ~4s because of the hero photo plus the carriage backdrop.
- Phone performance: `app/icon.png` must stay tiny (it was 67KB, now 2.8KB PNG8), because it loads before LCP. Phones get `carriage-interior-900.webp` (14KB) via the mobile media query; desktop gets the q64 1536px WebP (52KB). The original 100KB backdrop is in commit 898b241 if higher quality is needed. Three Lighthouse mobile runs after this: 92–93 performance, LCP 3.2–3.4s.
- Uploads persist through `UPLOAD_DIR` (Railway volume mounted at `/data`, `UPLOAD_DIR=/data/uploads`). `lib/upload.ts#uploadDir()` is the single source for write and serve paths. Files committed under `public/uploads` still serve statically. `BLOB_READ_WRITE_TOKEN` takes precedence when set.
- Production already uses `NEXT_PUBLIC_BASE_URL=https://kiwi-journeys-production.up.railway.app`. `kiwiglobetours.co.nz` is a separate live nginx site, so do not repoint DNS without the owner.
- Safari engine check: Playwright WebKit (`/tmp/kiwi-audit-tools`, `playwright install webkit`) passes 11 routes at iPhone 14 and 1440px, plus the booking widget flow. A just-restarted server can serve the loading placeholder on its first request; re-sample before calling it a bug.
- Dependency advisory resolved with `overrides: { "deepmerge-ts": "^8.0.2" }` under Prisma 6.19.3 (`npm audit`: 0 vulnerabilities; prisma validate/generate/migrate status pass). Remove the override once Prisma ships it.
- The homepage sections below the hero use `.defer-render` (`content-visibility: auto` with an intrinsic size). Lighthouse mobile is 93–94 across three runs, with LCP 3.1–3.2s simulated and ~0.1s observed; the remainder is framework JS and fonts.

## Search and booking pass (2026-09-25)

- The brand is Kiwi Globe Tours everywhere (titles, schema `settings.name`, copy). "Kiwi Journeys" is only the repo name; do not use it in public or admin copy.
- JSON-LD image URLs must be absolute; pass CMS paths through `absoluteUrl(SITE_URL, path)` from `lib/json-ld.ts`. Tour `itinerary` is an `ItemList` of step descriptions (steps have no place names, so never invent "Stop N" Places). No `aggregateRating`: testimonials are unverified.
- Tour meta descriptions are trimmed to ~158 chars and end with the from-price and the 72-hour refund term. Destination descriptions pad short CMS blurbs with the real tour count.
- Booking widget: choosing a date auto-selects the only open departure, choosing a departure pre-fills one of the first price option, and on phones step 02 scrolls into view. The book-page header shows the tour's `priceFromCents` (the adult from-price, matching the tour page), never the cheapest child fare.
- `PageHero compact` shortens the hero on phones for listing pages (`/tours`) so filters show on the first screen.
- Phone LCP experiments that made it worse, do not repeat: Geist `preload: false` (LCP 3.3s, score 92) and `experimental.inlineCss` (FCP 0.9s but LCP 3.3s). Baseline stays 93–94 / LCP 3.1–3.2s simulated; the remaining gap needs a hero redesign.
- The rtk hook rewrites `npx next start` into a filtered wrapper that never starts a server; start the preview with `./node_modules/.bin/next start -p 3101`. Audit tools can be installed anywhere and passed via `AUDIT_TOOLS`.

## Rebrand discovery (2026-11-16)

- The owner requested a complete visual rebrand and selected the Quiet premium direction (midnight blue, pale stone, refined type, expansive photography). The owner explicitly clarified that **Kiwi Globe Tours is the brand name** and asked to focus on the logo first. Keep that name. The assistant's “Still South” naming proposal was a misinterpretation, not an approved requirement; its design brief and logo studies are superseded. Earlier visual-direction notes do not prohibit the requested visual replacement. No application changes were made during discovery.
- `src/config/site.ts` is not the sole brand source despite its header comment. `getSiteSettings()` in `src/lib/content.ts` returns the database singleton's name, logo, copy and contact fields when present; config/default changes alone will not replace those live values. Explicit old-name/domain references also exist in metadata, API email copy, admin UI and email-job modules. Audit all of these when implementing a chosen identity.
- Existing contact channels and domain configuration are operational values. A proposed new name does not establish a working replacement mailbox, domain or social account; keep real contact destinations until replacements are configured.
- Logo refinement: the owner explicitly asked for a kiwi bird inside the wording, then rejected the bird-in-o serif treatment. The latest unapproved alternative integrates a kiwi profile into the K of a sans-serif Kiwi wordmark, with GLOBE TOURS beneath. Generated logo sheets remain unapproved concepts, not production vector assets; do not infer approval or deploy them from requests to refine them.

## Homepage review (2026-12-05)

- The local preview can render no tours when PostgreSQL at `/tmp:5432` is stopped. `getTours()` then returns an empty list with demo fallback disabled. Do not treat this as proof that the live CMS has no published tours or enable bundled content silently. The homepage and tour listing should offer an honest enquiry path in this state.
- The image in the third cinematic hero chapter is Arthur's Pass, and its link leads to the Christchurch destination. Label the chapter accordingly; do not describe it as Aoraki/Mackenzie with that image.
- Keep the homepage route to bookable tours prominent. A separate accordion gallery duplicated the hero and island panels and delayed the practical links, so the current homepage uses two island panels after the tours section instead.
- The homepage previously placed a long multi-day route builder immediately after day-tour and island sections. The owner has explicitly described the core offering as same-day outings; keep the homepage focused on those. Multi-day routes still exist elsewhere in this working tree and need a separate product-scope decision before any site-wide removal.

## Public design revision (2026-12-05)

- This supersedes the static hero chapters above. The opening photo comes from site settings. Subsequent views link to published tours. The native GET finder uses the same destination strings as ToursExplorer. Duration choices come from the current catalogue.
- Use PageHero plain for forms, maps and reference pages. Keep landscape photography for place pages. Use font-display for the Barlow family, not an ambiguous Tailwind font variable.
- The legacy multi-day URL temporarily redirects to /tours via next.config.ts. Its source remains available. CMS destination aliases with their own records take precedence over generic Christchurch information.
- Local Homebrew postgresql@14 can be started with brew services run postgresql@14 without seeding. Check /api/health and actual tour content before browser audits.
- Railway CLI releases must include public/images. A direct upload from an allowlisted staging directory with --path-as-root includes uncommitted app files without sending local credentials or audit outputs. This does not update main, so a subsequent Git deployment may replace the CLI release.
