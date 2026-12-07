# AdSetu

Next.js app: product URL → research → strategy → approval → editable ad copy → PNG/JSON export,
plus a directory of India import-export portals.

## Run (Node 18.18 or newer)
    npm install
    npm run dev          # http://localhost:3000

## Real AI copy (optional)
    cp .env.example .env.local   # add ANTHROPIC_API_KEY
Without a key the app builds template drafts from the page's own text.

## Production
    npm run build && npm start
Demo requests are saved to data/leads.jsonl. This needs a server with a persistent disk
(a VPS, Render or Railway with a disk). On Vercel, replace app/api/demo with a database.
Before going public, add rate limiting to /api/campaign, since each call can cost API credits.

## Not built yet
Video/audio rendering, auto-publishing to ad platforms, logins, payments,
and direct integration with government portals (they are links).

## Rename
Search for "AdSetu".
