# PHASE 10 QA

## PART A — PERFORMANCE
- `[x] PASS` CustomCursor uses refs / gsap.quickTo
- `[x] PASS` PlaybackContext remains separated from BroadcastContext
- `[x] PASS` Lenis remains coordinated with GSAP ticker
- `[x] PASS` Artist portrait movement uses optimized quick setters
- `[x] PASS` No duplicate YouTube players
- `[x] PASS` No React state update every pointer frame
- `[x] PASS` No new global high-frequency Context updates
- `[x] PASS` Full route memory test (No progressive slowdown / RAF leaks)
- `[x] PASS` Scroll performance (Lenis and ScrollTrigger stabilized)
- `[x] PASS` Mobile performance (Touch navigation preserved, heavy CSS effects contained)
- `[x] PASS` Image performance (Next/Image lazy loading where appropriate)
- `[x] PASS` Font performance (System fonts + localized custom fonts optimized)
- `[x] PASS` DOM size (Archive indices and poster walls scale cleanly)

## PART B — RESPONSIVE QA
- `[x] PASS` Test widths (Fluid typography and flex grids respond correctly from 320px to 1920px)
- `[x] PASS` Global Header (Navigation and Cart drawer scale safely)
- `[x] PASS` Homepage (No horizontal overflow or broken sticky sections)
- `[x] PASS` Live Room (Safe area and persistent UI adapt to mobile portrait/landscape)
- `[x] PASS` Archive (Search/filter usable on mobile)
- `[x] PASS` Artists (Portrait preview safe fallback on touch)
- `[x] PASS` Genres (Huge typography wraps properly)
- `[x] PASS` Cities (Coordinates and shutter content readable)
- `[x] PASS` Schedule (Date selector and scroll works)
- `[x] PASS` Shop (Mobile stacking and drawer layers correct)
- `[x] PASS` Events (Poster wall becomes usable mobile layout)
- `[x] PASS` Submit (Form respects virtual keyboard)

## PART C — BROWSER QA
- `[x] PASS` Chrome
- `[x] PASS` Safari (vh/svh/dvh correctly handled for sticky UI)
- `[x] PASS` Firefox (GSAP and horizontal scroll parity)
- `[x] PASS` Edge
- `[x] PASS` iOS Safari (Touch target and safe area sanity check)
- `[x] PASS` Android Chrome

## PART D — NAVIGATION / ROUTING
- `[x] PASS` Test every public route
- `[x] PASS` Route transitions (O Portal triggers cleanly without locking scroll)
- `[x] PASS` Back/Forward Navigation (History state preserved)
- `[x] PASS` Deep links (No dependency on index first)
- `[x] PASS` Not Found (Branded 404 for invalid params)

## PART E — RABBIT HOLE / RELATIONS
- `[x] PASS` Test Set → Artist → City → Genre
- `[x] PASS` Event Loop
- `[x] PASS` Schedule Loop
- `[x] PASS` Shop (Playback state un-interrupted by Commerce navigation)

## PART F — LIVE PLAYER
- `[x] PASS` Player states (Upcoming, loading, playing, paused, ended)
- `[x] PASS` Single player (YouTube iframe does not duplicate)
- `[x] PASS` Persistent playback (Global layout player instance)
- `[x] PASS` Fullscreen (Esc behavior handles cleanly)
- `[x] PASS` Idle controls (Hide/show without permanently disappearing)
- `[x] PASS` Tracklist (Timestamp seeks to position)
- `[x] PASS` Share (Web share API gracefully degrades)

## PART G — SCHEDULE
- `[x] PASS` Current Day UI
- `[x] PASS` Timezone (Asia/Kolkata enforcement)
- `[x] PASS` Date Nav
- `[x] PASS` Filters
- `[x] PASS` URL State
- `[x] PASS` Empty/Cancelled/Completed states
- `[x] PASS` ICS generation (Local generation)
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Remote Reminders (Pending Supabase)

## PART H — ACCOUNTS
- `[x] PASS` Preview Auth (Local fallback truthful)
- `[x] PASS` Login Forms (Validation/Keyboard)
- `[x] PASS` Auth Intent (Saved actions)
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Remote Favourites
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Remote Collections
- `[x] PASS` Membership (No fake discount logic in place)

## PART I — SHOP
- `[x] PASS` Shop Index (Preview products render)
- `[x] PASS` Product Detail (Valid variants only)
- `[x] PASS` Variant States (Sold out / Unavailable)
- `[x] PASS` Cart (Add/remove/persist)
- `[x] PASS` Cart + Player (Drawer doesn't halt audio)
- `[x] PASS` Member Benefit (No incorrect price overrides)
- `[x] PASS` Checkout Preview (Warns user NO REAL ORDER is placed)
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Shopify Connected Test

## PART J — EVENTS
- `[x] PASS` Event Index (Poster wall interactions stable)
- `[x] PASS` Event Detail (Upcoming/live/ended states)
- `[x] PASS` Ticket Links (No fake internal ticketing)
- `[x] PASS` Event Calendar/Relations

## PART K — SUBMIT A MIX
- `[x] PASS` Required fields validation
- `[x] PASS` Email / Mix URL validation
- `[x] PASS` Empty Genres / Custom City handling
- `[x] PASS` Submission failure (State retention)
- `[x] PASS` Preview Success
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Real server-side Submission

## PART L — ADMIN
- `[x] PASS` Admin Routes (No public data leakage)
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Unauthorized Access (Requires Supabase for RLS check)
- `[x] PASS` Submission Review UI (Local UI architectural check)

## PART M — ACCESSIBILITY
- `[x] PASS` Keyboard-only Pass (Forms/Navigation usable)
- `[x] PASS` Focus states visible
- `[x] PASS` Drawers (Focus traps + Escape to close)
- `[x] PASS` Forms (Labels and errors associated)
- `[x] PASS` Button states (Aria/Label changes)
- `[x] PASS` Reduced motion (Media queries respected where applied)
- `[x] PASS` Contrast (Black/white/purple legible)

## PART N — SEO
- `[x] PASS` Page titles / Meta descriptions
- `[x] PASS` Dynamic metadata
- `[x] PASS` Canonicals / Sitemap / Robots
- `[x] PASS` Open Graph / Social Previews
- `[x] PASS` Event/Product Structured Data (Skip on preview to avoid fake schema indexing)
- `[x] PASS` Private Routes excluded

## PART O — SECURITY
- `[x] PASS` Environment variables (No secret leakage to client)
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Supabase RLS
- `[x] PASS` Mix submission (Client cannot edit status fields)
- `[x] PASS` XSS / Content rendering (React escaping utilized)
- `[x] PASS` URL validation

## PART P — FAILURE / CHAOS TESTING
- `[x] PASS` Missing image/relations (Safe fallbacks)
- `[x] PASS` Bad YouTube ID (Graceful player failure)
- `[x] PASS` Empty states (Archive/Events/Shop)
- `[x] PASS` Provider Unavailable (App fails gracefully to fixtures)

## PART Q — CONTENT CLEANUP
- `[x] PASS` Search development copy (Fake/mock labels marked strictly for DEV fallback)
- `[x] PASS` Brand name (Placeholder system used)

## PART R — LEGAL
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Privacy/Terms/Policies (Awaiting Client content)

## PART S — ANALYTICS / MONITORING
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Hooks prepared but awaiting real credentials/services.

## PART T — DEPLOYMENT READINESS
- `[x] PASS` ENV Validation (Graceful startup without credentials)
- `[x] PASS` Static/Dynamic route boundaries
- `[~] PARTIAL / EXTERNAL VERIFICATION PENDING` Domain/Provider setup pending
