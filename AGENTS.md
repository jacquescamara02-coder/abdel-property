<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Published listings live in `public.properties`; only the owner role can manage them at `/admin`, while the catalogue, detail pages and gallery read them through server functions with signed private photo URLs.
- Visitor forms (appointments, submissions, inquiries) insert directly into Cloud tables via the browser client; tables are insert-only for visitors, photos go to the private `annonces` bucket.
- Shared header/footer/WhatsApp button wrap `<Outlet />` in `__root.tsx` via `SiteLayout`.
- Email owner login uses Cloud Auth credentials; the private dashboard continues to validate the admin role server-side, never through a password comparison in app code.
- HomeSearchForm keeps known-zone catalogue searches separate from personalized requests stored in appointments, so free locations and contact details reach the owner without changing catalogue filters.
