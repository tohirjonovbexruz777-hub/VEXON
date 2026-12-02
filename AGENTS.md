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

## App rules
- Arena celebrations consume the quiz's committed-answer callback and profile grade through a pure eligibility helper, keeping scoring shared and repeat celebrations deduplicated per question.
- Keep the reference-inspired background and surface styling in shared semantic CSS tokens and shared page headings, so public and learning pages stay visually consistent.
- Keep 3D scenes in a lazy-loaded client-mounted React Three Fiber module, so server rendering stays browser-safe.
- Use TanStack Router view transitions for book-like navigation with a CSS fallback and reduced-motion support, so page controls remain usable.
- Coordinate shared content entrances with the navigation motion controller and IntersectionObserver; never hide unhydrated content, and disconnect observers on cleanup or reduced-motion changes to preserve accessibility and performance.
- Keep profile edits in the existing explicitly labeled device-only demo store until real account persistence is requested, so no cloud account claims are implied.
- Teacher tools, tutor saves, and settings reuse the explicitly labeled demo store; keep validation in pure helpers and tutor replies behind the service layer, so a future production integration has a clear boundary.

- Keep language state in the SSR-safe LocaleProvider and use translation helpers at React render boundaries; never translate by mutating DOM text, so interactions and hydration remain consistent.
- Learning modules reuse curated content and the device-only store; HTML/CSS previews use a script-free sandbox with a restrictive CSP, so entered code cannot access the app.
- Accounts use Lovable Cloud auth; the first signed-up user gets the admin role via signup trigger, and the admin panel reads all profiles through an RLS has_role policy, so admin access is server-enforced. Learning data stays device-local with a summary synced to profiles.
