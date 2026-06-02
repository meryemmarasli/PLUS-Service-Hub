# PLUS Service Hub

React + Vite app using [Carbon Design System](https://carbondesignsystem.com/) and [Supabase](https://supabase.com/).

## Setup

```bash
npm install
cp .env.example .env
```

### Local Supabase (Docker required)

```bash
npm run supabase:start
npm run supabase:reset   # applies migrations in supabase/migrations/
```

Copy `API URL` and `anon key` from the CLI output into `.env`:

```env
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<anon-key-from-cli>
```

### Hosted Supabase

Create a project at [supabase.com](https://supabase.com), run migrations (`supabase link` then `supabase db push`), and set `.env` from **Settings → API**.

## Development

```bash
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run supabase:start` | Start local Supabase |
| `npm run supabase:stop` | Stop local Supabase |
| `npm run supabase:reset` | Reset DB and run migrations |

## Project layout

- `src/lib/supabase.ts` — Supabase client factory
- `src/contexts/SupabaseProvider.tsx` — client + auth session context
- `src/components/SupabaseStatus.tsx` — connection check and `services` table preview
- `supabase/migrations/` — Postgres schema and RLS policies
