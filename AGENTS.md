<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Prices are stored in USD (`fromUsd`) and rendered via `useCurrency().format` from src/lib/currency.ts — never hardcode currency strings, so the switcher applies everywhere.
- Shared site header lives in src/components/SiteNav.tsx; reuse it on new pages instead of hand-rolling nav.
- Public inquiry forms insert directly with the browser client into insert-only tables (anon INSERT policy, no read access) — keeps submissions private without auth.
- Admin CRM lives under src/routes/_authenticated/admin.tsx; admin access is checked via the has_role() SQL function on user_roles, and RLS grants admins SELECT/UPDATE on lead tables — never trust client-side role flags.
- Circuit cards, brochures, checkout and sitemap use the shared journeys/tours registries; adding a circuit there keeps every entry point consistent.
- Tour interaction state belongs in the tour page, shared by the day navigator, elevation chart and both quote panels, so selections survive opening the mobile sheet.
