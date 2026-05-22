# EquiTrack

Equestrian athlete performance tracker — log rides, view analytics, and manage athletes (trainer/admin roles). Built from the EquiTrack landing design with **Supabase** for auth and data.

## Stack

- **Frontend:** static HTML, CSS, vanilla JavaScript (Chart.js for analytics)
- **Backend:** [Supabase](https://supabase.com) — Auth, Postgres, Row Level Security

## Features

- Sign up / sign in (email + password)
- Log training sessions (horse, discipline, duration, score, rating, notes)
- Athlete’s Area with KPIs and charts (30 / 90 / 365 days, all time)
- Full dashboard: overview, session log, add session
- Roles: `athlete` (default), `trainer`, `admin`
- Trainers see assigned athletes; admins see all profiles
- EN / PT language toggle

## Local development

1. Clone the repo and serve the folder (any static server):

   ```bash
   npx serve .
   # or: python3 -m http.server 8080
   ```

2. Open `http://localhost:3000` (or your port). Config is in `config.js` (Supabase URL + anon key).

3. Create an account via **Sign in → Create account**, confirm email if required in your Supabase project, then sign in.

## Supabase project

- **Project:** Equitrack (`hrahcqyaczhnlodacmen`)
- **Tables:** `profiles`, `sessions`, `trainer_athletes`
- **Migrations:** `supabase/migrations/`

### Assign roles (SQL editor)

```sql
-- Make a user a trainer
UPDATE profiles SET role = 'trainer' WHERE id = '<user-uuid>';

-- Make a user admin
UPDATE profiles SET role = 'admin' WHERE id = '<user-uuid>';

-- Link trainer to athlete
INSERT INTO trainer_athletes (trainer_id, athlete_id)
VALUES ('<trainer-uuid>', '<athlete-uuid>');
```

## Deploy (GitHub Pages)

Deployments run automatically when you push to **`main`** (workflow: `.github/workflows/static.yml`).

1. In GitHub: **Settings → Pages → Build and deployment** → Source: **GitHub Actions**.
2. Merge your feature branch into `main` and push.
3. After the workflow finishes, the site is live at **`https://bernardopmtld.github.io/equitracker/`**.

4. Custom domain `equitrack.io`: DNS must point to GitHub Pages (not registrar parking). See [docs/custom-domain-dns.md](docs/custom-domain-dns.md) if the domain shows a blank page or `/lander`.

**Supabase auth:** In the [Supabase dashboard](https://supabase.com/dashboard) → **Authentication → URL configuration**, add your site URL and redirect URLs (e.g. `https://bernardopmtld.github.io/equitracker/**` and your custom domain).

For frontend work, edit `index.html`, `styles.css`, and `app.js`, push to `main`, and wait ~1 minute for the deploy workflow.

## File layout

| File | Purpose |
|------|---------|
| `index.html` | App shell and dashboard UI |
| `styles.css` | Design system from EquiTrack mockup |
| `app.js` | Auth, sessions, charts, i18n |
| `config.js` | Supabase URL and anon key |
| `supabase/migrations/` | Database schema and RLS policies |
