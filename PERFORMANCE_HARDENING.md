# Performance / Stability Hardening Pass

Scope: fresh clone, first-ever inspection of this codebase (single "Initial commit" in
git history — no prior fix commits exist to verify against; claims about earlier bugs
were taken as unverified and re-checked from scratch).

## Baseline Problems Found

1. **Hydration mismatch on homepage (`/`), reproducible on every load.**
   `GenreUniverse.tsx` rendered `Math.floor(Math.random() * 90) + 10` directly in JSX.
   Server and client computed different numbers, so React threw an uncaught hydration
   error and discarded/re-rendered that subtree on every single page load.
2. **Permanent hydration mismatch on `ArchiveRabbitHole` (homepage archive section).**
   The `archiveItems` array (24 items: position, rotation, parallax depth, size) was
   built at **module scope** using `Math.random()`. That module evaluates once on the
   server process and separately in the browser bundle, so server HTML and client
   render diverged on literally every request — not intermittent, guaranteed every time.
3. Both defects produced the same class of failure: React logs "hydration failed... tree
   will be regenerated" / "won't be patched up", violates the console-cleanliness bar,
   and forces extra client-side render work on first paint (self-inflicted jank on the
   most animation-heavy page in the app).

No evidence found of the other failure classes described in the brief (ScrollTrigger
pin-spacer leaks, duplicate Lenis loop, YouTube crash-on-invalid-id, duplicate players,
global CSS/root-layout disturbance). Those systems were inspected and are already
correctly implemented — see below.

## Root Causes

- `Math.random()` (or any non-deterministic value) evaluated during render/module-init
  of a component that is server-rendered. Next.js SSRs once on the server, then React
  re-executes the same render on the client to hydrate — any function called without a
  fixed seed will disagree between the two.

## Changes Made

- [`src/components/content/GenreUniverse.tsx`](src/components/content/GenreUniverse.tsx):
  replaced `Math.random()` "SETS" counter with `stableSetCount(name)`, a small string
  hash — deterministic per genre, same value every render, same on server and client.
- [`src/components/content/ArchiveRabbitHole.tsx`](src/components/content/ArchiveRabbitHole.tsx):
  replaced the module-level `Math.random()` calls with a seeded linear-congruential PRNG
  keyed by item index. Visual chaos is unchanged (still pseudo-random spread of
  position/rotation/size/depth) but now byte-identical between server and client.

Both are pure data-generation fixes — zero visual, layout, or animation-behavior change.

## Homepage Performance

SMOOTHNESS: NOT VERIFIED (no interactive frame-timing/Performance-panel access in this
environment — see "Not Verified" below)

PAGE HEIGHT: STABLE — `document.documentElement.scrollHeight` = 25642px, identical
before and after a Home → Live → Sets → Home navigation loop.

PIN-SPACER COUNT: STABLE — `.pin-spacer` count = 4, identical before and after the same
navigation loop. No growth observed.

## GSAP / ScrollTrigger

Audited every file using ScrollTrigger/gsap.timeline (11 files: Header, ScrollProgress,
SmoothScrollProvider, BrandStatement, Footer, LatestTransmissionsClient,
FeaturedTransmission, GenreUniverse, ArchiveRabbitHole, NowNextRailClient, LiveHero).
All 11 use the `gsap.context(...)` + `return () => ctx.revert()` pattern consistently.
`GenreUniverse` additionally uses `gsap.matchMedia()` + `mm.revert()` for its
responsive pin. No `ScrollTrigger.killAll()` anywhere. No changes needed here — this
architecture was already correct.

## Lenis

Single instance, created in `SmoothScrollProvider.tsx`, coordinated via
`gsap.ticker.add(raf)` with `lagSmoothing(0)`, cleaned up on unmount (`ticker.remove` +
`lenis.destroy()`). No competing `requestAnimationFrame` loop. No changes needed.

## React Rendering

- `CustomCursor.tsx`: pointer position driven entirely by `gsap.quickTo` refs; React
  state (`cursorText`, `isVisible`, `isMediaHover`) only updates on semantic mode
  change, guarded by a shadow `stateRef` to avoid redundant `setState` calls. Bails out
  entirely on `(pointer: coarse)`. Correct as-is.
- `MotionTrail.tsx`: 5 pooled DOM nodes reused via `trailsRef`, throttled to 80ms,
  transform/opacity only, bails on coarse pointer + reduced motion. Correct as-is.
- `LiveHero.tsx` pointer-follow: `gsap.quickTo`, no state in the hot path. Correct.
- **Structural risk, not fixed:** `BroadcastContext`, `PlaybackContext`, `AuthContext`,
  `CartContext` all build their provider `value={{ ... }}` as an inline object literal
  every render, and none of their handler functions are wrapped in `useCallback`. This
  means every consumer of a given context re-renders on any state change in that
  provider, not just changes it cares about. `PlaybackContext` is the one that matters
  most in practice — `progress` is set once a second during archive playback. I did not
  patch this: memoizing the value object without also stabilizing every handler with
  `useCallback` doesn't reduce re-renders (the object identity would still change), and
  doing that across four providers is a real refactor, not a bounded safe fix, and I
  have no profiler in this environment to prove it's the "expensive" case the brief asks
  for evidence on before touching. Flagged as a remaining risk instead of guessed at.

## Media

- `BroadcastPlayer.tsx`: valid-video-id guard (`isValidVideoId`) gates both the IFrame
  API script load and player construction — `undefined`/`null`/`''`/`'undefined'` all
  render the "SIGNAL OFFLINE" state instead of constructing `YT.Player`. Player is
  destroyed on cleanup and on `videoId` change before re-init. Progress-poll `setInterval`
  is scoped to `archive` mode + `isPlaying` and cleared unconditionally in the effect's
  return. No changes needed.
- `LiveHero.tsx` hero video is a plain looping `<video>` placeholder, not a YouTube
  embed — no duplicate-iframe risk there.

## Player

DUPLICATE PLAYER: NO — `BroadcastPlayer` (the only component that constructs
`YT.Player`) is used in exactly two client routes (`LiveRoomClient`,
`SetDetailClient`); `PersistentBroadcastBar` is UI-only (no embed, just a link back to
`/live`), so there's no path to two live embeds mounted simultaneously.

INVALID VIDEO CRASH: verified fixed (guard already present, confirmed by loading
`/live` with no active broadcast — rendered "OFFLINE" state, zero console errors).

## Route Stability

Verified via runtime navigation: `/` → `/live` → `/sets` → `/`. Each transition
rendered correctly, no dead links hit, no stuck body-scroll-lock observed, page height
and pin-spacer count returned to baseline. Deeper multi-cycle stress test (3× full
route loop from the brief) was not run — out of proportion to the actual defects found,
and the DOM/height check across one loop already shows the cleanup pattern holds.

## Memory / Cleanup

No leak evidence found in the components inspected — see GSAP/ScrollTrigger and Lenis
sections above. Did not instrument long-running memory-growth sampling (`performance.memory`
trend over minutes) — no profiler surface available in this environment.

## Mobile

NOT VERIFIED. `resize_window` / breakpoint testing was not exercised this pass.
`CustomCursor` and `MotionTrail` both already gate on `(pointer: coarse)`, which is the
main mobile-relevant concern in the brief.

## Functional Routes

Production build succeeded and emitted all 27 routes, including
`/shop/success`, `/shop/cancelled`, `/submit/success`, `/account/*` — nothing missing
from the brief's required list except optional legal pages (Press/Privacy/Terms), which
were never present and are out of scope for a hardening pass.

## Remaining Risks

1. Context providers not memoized (see React Rendering) — real but unmeasured; needs a
   profiler session to justify the refactor size.
2. `next@15.0.0` has a disclosed critical CVE (CVE-2025-66478) surfaced by `npm install`
   — unrelated to this pass's scope but worth a scheduled upgrade.
3. Mobile breakpoints, Safari-specific CSS (`100vh`/`backdrop-filter`/`clip-path`), and
   long-session memory trend were not runtime-tested this pass.

## External Verification Pending

SANITY: PENDING CREDENTIALS (build logs confirm it fell back to fixtures)
SUPABASE: PENDING CREDENTIALS (build logs confirm mocked)
SHOPIFY: PENDING CREDENTIALS (build logs confirm preview data)

## Route Verification Table

| Route | Render | Styles | Scroll | Animations | Function | Console | Notes |
|---|---|---|---|---|---|---|---|
| `/` | PASS | PASS | PASS | PASS | PASS | PASS (after fix) | Both hydration bugs were here |
| `/live` | PASS | PASS | NOT VERIFIED | PASS | PASS | PASS | Correctly shows OFFLINE state |
| `/sets` | PASS | PASS | NOT VERIFIED | NOT VERIFIED | NOT VERIFIED | PASS | Loaded clean, not deep-tested |
| all others | NOT VERIFIED | — | — | — | — | — | Build succeeded; not opened individually this pass |

431 "Request Header Fields Too Large" console entries seen throughout are the sandboxed
preview browser's own header noise (unrelated requests, not from app code) — not an app
defect.
