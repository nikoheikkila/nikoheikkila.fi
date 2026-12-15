---
name: deploy
description: Procedures for validating, planning, and deploying the blog and Cloudflare infrastructure. Use when asked to plan or deploy infrastructure changes.
---

# Deploy Procedure

1. Consult the `opentofu` skill.
2. Run `task tofu:validate` and `task tofu:plan` from the repo root.
3. If the site changed (`wrangler.jsonc`, `static/`, or the Gatsby build), run `task build`. Site changes deploy only through CI: a Workers Preview on each pull request, production on merge to `main`.
4. Show the plan output and summarise what resources would change. Do not apply without explicit confirmation.

