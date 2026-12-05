# Deployment

- **Site**: static files on Vercel, project `mouna-ai` → https://mouna-ai.vercel.app.
  Deploy: `npx vercel deploy --prod` from `mouna-ai-deploy/` (token via `VERCEL_TOKEN`). `.vercelignore` keeps
  `supabase/`, `engine/`, `scripts/`, `docs/` and the unused `js/db.js` out of the site.
- **Backend**: Supabase project `mouna-ai` (ref `witunktmhkzsdxeuowei`, Frankfurt, free plan). Migrations `supabase/migrations/0001–0007`,
  then `supabase/seed.sql`. The browser only has the **publishable** key (`js/config.js`); RLS protects the data.
- **Accounts**: created with `private.make_user(email, password, name)` in the SQL editor, then set `profiles.role` / `store_id`.
  Passwords are kept outside the repo.
- **Dashboard settings to check** (Auth): turn **off** "Confirm email" (Sign In / Providers → Email) for instant sign-up,
  and set Site URL to `https://mouna-ai.vercel.app` (URL Configuration).
- **Rebuild seed**: `python scripts/build_seed.py --images <folder of OFF photos named by barcode>`.
