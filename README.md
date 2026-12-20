# SAU Circle

Private community platform for Agriculture 85th Batch (SAU 26).
Stack: React + Vite + TypeScript + Tailwind, Supabase (Auth, Postgres, Storage, Realtime), Netlify.

## Status
Phase 1 (foundation): layout, routing, header, bottom nav, Supabase client. Features are placeholders until later phases.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key.
3. `npm run dev`

## Deploy (Netlify, from GitHub)
- Build command: `npm run build`, publish directory: `dist` (already in `netlify.toml`).
- Add env vars `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Netlify > Site settings > Environment variables.

## Security notes
- Only the anon key goes in this project. Never add the service_role key.
- All access rules live in Postgres RLS (added from Phase 2), not in the frontend.
