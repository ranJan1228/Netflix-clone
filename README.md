# Netflix Clone — Full‑Stack Streaming App (React + Supabase)

Modern, production‑style Netflix clone built with React, TypeScript, Tailwind CSS, and Vite. It includes a fully functional UX (marketing, auth, browse, search, title details, player) and a dual‑mode backend: real Supabase integration or an offline local fallback with mock content.

## Live Demo

- Deployed app: https://pn1kf1frzav0.space.minimax.io
- Try:
  - Sign up/login
  - Browse featured and carousels
  - Add/remove from watchlist
  - Play videos with custom controls and resume
  - Search by title/description/genre

## Highlights

- Complete Netflix‑like flow: marketing → auth → browse → details → watch
- Dual backend modes:
  - Supabase (Postgres + Auth + RLS)
  - Offline fallback (localStorage + curated mock content)
- Polished UX:
  - Skeleton loaders (Browse, Title)
  - Toast feedback via Sonner
  - Debounced search with spinner
  - Responsive and accessible components

## Architecture

- Frontend: React 18, TypeScript, React Router 6, Tailwind CSS, Vite
- Backend Abstraction: `src/lib/backend.ts`
  - Uses Supabase when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
  - Falls back to localStorage + mock catalog (e.g., Big Buck Bunny, Sintel)
- Auth: `src/contexts/AuthContext.tsx`
  - Online mode: Supabase Auth (JWT session)
  - Offline mode: lightweight local user with toasts

## Project Structure

```
netflix-clone/
├── src/
│   ├── components/         
│   ├── contexts/           # Auth provider (online/offline aware)
│   ├── lib/
│   │   ├── backend.ts      # Backend abstraction (Supabase or offline)
│   │   └── supabase.ts     # Supabase client (env‑based)
│   ├── pages/
│   │   ├── MarketingHomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SignUpPage.tsx
│   │   ├── BrowsePage.tsx
│   │   ├── SearchPage.tsx
│   │   ├── TitleDetailPage.tsx
│   │   └── WatchPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended): `npm i -g pnpm`

### Run (Offline Mode – no backend required)

```bash
cd netflix-clone
pnpm install
pnpm dev
# Open the browser URL printed by Vite (usually http://localhost:5173)
```

In offline mode:
- A local user is created on sign‑up/sign‑in
- Watchlist and viewing history persist in `localStorage`
- Curated mock catalog provides playable videos

### Run (Supabase Mode)

Create `.env` in `netflix-clone/`:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

Then run:

```bash
pnpm install
pnpm dev
```

### Scripts

- `pnpm dev` — start dev server
- `pnpm build` — typecheck + production build
- `pnpm preview` — serve the built app locally
- `pnpm lint` — run ESLint
- `pnpm clean` — clean local caches and node_modules

## Supabase Schema (Online Mode)

Tables expected by the app:
- `user_profiles` (id, full_name, avatar_url, timestamps)
- `content` (id, title, description, type, genres[], release_year, duration_minutes, thumbnail_url, backdrop_url, video_url, rating, created_at)
- `watchlist` (id, user_id, content_id, added_at)
- `viewing_history` (id, user_id, content_id, progress_seconds, duration_seconds, last_watched_at, completed)
- `user_ratings` (optional: ratings/likes)

All tables should have Row Level Security enabled so users only access their own `watchlist` and `viewing_history`.

## Feature Details

- Marketing Home
  - Hero, feature blocks, FAQ, CTA to Sign Up
- Authentication
  - Email/password, profile bootstrap, redirects, toasts on actions
- Browse
  - Featured hero billboard
  - Carousels and hover cards with quick actions
  - Watchlist toggle with toasts
  - Skeleton placeholders while loading
- Search
  - Debounced (300ms) search with spinner
  - Filters titles/descriptions/genres
  - Genre chips and no‑results state
  - Skeleton grid during loading
- Title Details
  - Backdrop hero, metadata, similar items
  - Watchlist toggle + toasts
  - Skeleton state while loading
- Player
  - Custom controls (play/pause/seek/volume/fullscreen)
  - Skip intro (10–100s window)
  - Auto‑hide controls, progress save, resume playback

## Performance

- Built artifacts (from a recent build):
  - JS: ~534 kB; gzip ~128 kB
  - CSS: ~25.5 kB; gzip ~5.4 kB
- Good practices: route‑based code splitting, memoized handlers, debounced search, skeletons

## Accessibility & UX

- Keyboard‑navigable components, semantic structure
- Clear focus states, ARIA attributes where appropriate
- Toast feedback for key actions and errors

## Security

- Supabase Auth (JWT) in online mode
- RLS on user‑scoped tables
- No secrets in source; env‑based configuration

## Testing Locally (VS Code)

1. Install extensions: ESLint, Tailwind CSS IntelliSense
2. Terminal → `pnpm install`
3. Run: `pnpm dev`
4. Lint: `pnpm lint`
5. Build & preview: `pnpm build && pnpm preview`
6. Manual QA flows: sign up/in, browse, search, watchlist toggle, play, resume

## Roadmap Ideas

- Multiple profiles per account
- Recommendations
- Subtitles/captions and quality settings
- Season/episode support for series
- Admin content management

## License & Attribution

Created for educational/portfolio purposes. Netflix is a trademark of Netflix, Inc. Not affiliated or endorsed.

Media sources:
- Creative Commons videos (Big Buck Bunny, Sintel, Elephant Dream)
- Icons: Lucide React
- Fonts: Google Fonts (Inter, Outfit)

---

If this project helped you, consider leaving a ⭐
