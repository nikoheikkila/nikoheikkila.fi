---
name: troubleshooting
description: Known gotchas for GraphQL/type generation, GatsbyImage+flexbox, FlexSearch version constraints, dev server issues, and CI/deployment surprises (silently skipped PR workflows, stripped ETag headers, OpenTofu quirks). Load when debugging a build, layout, dev server, or CI/deployment problem in this repo.
---

### Common Build Issues

-   **GraphQL queries**: Run `task dev` to access GraphQL explorer at `localhost:8000/___graphql`
-   **Type generation**: Run `task typegen` to generate TypeScript types from GraphQL (or `task build` which triggers it)
-   **Cache issues**: Use `task clean` to clear build cache and delete `src/gatsby-types.d.ts`
-   **React SSR drops event handler props**: Gatsby's `setHeadComponents` renders via React's `renderToString`, which does not serialize event handler props (`onLoad`, `onClick`, etc.) to HTML attributes. The `<link media="print" onLoad="this.media='all'">` non-blocking font trick silently breaks in `gatsby-ssr.tsx` — the stylesheet is permanently `media="print"` and fonts never load. Use a plain `<link rel="stylesheet">` with `preconnect` hints instead.

### Image & Layout Issues

-   **GatsbyImage + flexbox**: Do not use `display: flex` on elements wrapping `GatsbyImage`. It breaks the visibility/loading mechanism (image stays `visibility: hidden`). Use `text-align: center` instead — constrained-layout `GatsbyImage` renders as `inline-block`.
-   **FlexSearch version**: Site search uses FlexSearch 0.8 directly (`createSearchIndex` in `src/search/index.ts`, built client-side in `useSearch`). `gatsby-plugin-local-search` and `react-use-flexsearch` (which required the 0.6.x API) are no longer used — do not reintroduce them.

### Development Server Issues

-   **Port conflicts**: Development server runs on <http://localhost:8000>. `task typegen` deliberately starts its throwaway dev server on 8999 so it cannot collide with `task dev` or `task serve` — a collision makes gatsby-cli prompt for another port and deadlock on piped stdio.
-   **Hot reload problems**: Restart dev server if hot reload stops working
-   **Asset loading**: Static assets are served from `/static` directory

### CI & Deployment Issues

-   **PR workflows silently missing**: when a pull request has merge conflicts, GitHub cannot create the merge ref and `pull_request` workflows do not run at all — no failure, just absence (only default-setup CodeQL checks appear). Check `gh pr view <n> --json mergeable` before debugging anything else.
-   **Missing `ETag` on HTML responses**: Cloudflare strips `ETag` from 200 `text/html` responses at the edge on both previews and production. Static assets keep their etags and conditional requests still work — this is expected, not a bug.
-   **OpenTofu provider quirks**: documented in the opentofu skill.
-   **Playwright browser-dependency install fails with `403 Forbidden` from `packages.microsoft.com`** ("repository … is no longer signed"): a runner-side apt mirror problem, unrelated to the change. Rerun with `gh run rerun <run-id> --failed`; dependent deploy jobs then continue.
-   **Reading CI logs**: `gh run view --log-failed` prints nothing while any job in the run is still in progress, and `gh api …/jobs/<id>/logs` refuses output containing escape sequences. Wait for the run to finish, then `gh run view <run-id> --job <job-id> --log > <scratchpad>/job.log` and grep the file.
-   **Relocating an OpenTofu module directory can silently un-ignore its artifacts**: a `.gitignore`'s unanchored patterns (e.g. `tfplan`, `.terraform/`) only cascade into directories actually nested underneath it. Moving the module that owns the `.gitignore` away from a sibling module leaves that sibling's build artifacts untracked — every root module directory needs its own `.gitignore`.
