# Production Setup

PUBLIC WEBSITE:
Next.js 15

CMS BACKEND:
Sanity Content Lake

EDITORIAL INTERFACE:
Standalone Sanity Studio

## Sanity Studio
The Sanity Studio runs as a completely independent workspace inside `sanity-studio/` to avoid polluting the public Next.js website with internal editorial dependencies (React 19 vs Next.js 15 conflicts in Sanity packages).

### How to run Studio locally
1. `cd sanity-studio`
2. `npm install`
3. `npm run dev`

### How to deploy it
Once real project credentials exist:
1. `cd sanity-studio`
2. `npm run deploy`
(This will deploy directly to a `.sanity.studio` domain depending on your plan).
