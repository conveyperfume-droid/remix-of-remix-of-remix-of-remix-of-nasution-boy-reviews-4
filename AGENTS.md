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

- Scope homepage palette overrides to `.creator-site` so visual refreshes do not change invoice previews or document exports.

- Keep decorative homepage illustrations separate from documentary Reel and invoice media so visual restyling does not alter evidence or exports.

- Invoice downloads capture only the displayed article with html-to-image; PDF uses the frame's aspect ratio without margins and PNG preserves full resolution, preventing print-style drift and outside-page capture.
- Composite decoded invoice images directly onto the export canvas and restore marked photo overlays afterward; this keeps PDF and PNG photos independent of foreignObject image support.
- The stored invoice PDF at `src/assets/Invoice_Nasution_Boy_3Second.pdf.asset.json` is a
  screen capture of the live `/invoice-3second` route, not a hand-made file. After any
  change to `src/routes/invoice-3second.tsx`, run
  `python3 scripts/make-invoice-pdf.py --upload` so the download keeps matching
  the preview; the script keeps the invoice on one page sized exactly to its frame.

