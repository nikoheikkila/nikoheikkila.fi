# Security Policy

## Supported Versions

This repository builds and deploys a single website. Only the current production deployment at
[nikoheikkila.fi](https://nikoheikkila.fi), built from the `main` branch, receives security fixes. Pull request
previews are short-lived and are deleted when the pull request closes.

## Reporting a Vulnerability

**Do not report security vulnerabilities through public issues, discussions, or pull requests.**

Report them privately through GitHub's
[private vulnerability reporting](https://github.com/nikoheikkila/nikoheikkila.fi/security/advisories/new). Include as
much of the following as you can:

- The type of issue (for example, cross-site scripting, secret exposure, or a workflow injection)
- The affected URL, file path, or workflow, with the branch or commit
- Step-by-step instructions to reproduce the issue
- A proof of concept, if you have one
- The impact, and how an attacker could exploit it

## What to Expect

This is a personal project maintained on a best-effort basis. I aim to:

- Acknowledge your report within 7 days
- Give an initial assessment within 14 days
- Keep you informed while I work on a fix
- Credit you in the published advisory, unless you prefer to remain anonymous

Please give me reasonable time to fix the issue before you disclose it publicly.

## Scope

In scope:

- The website at `nikoheikkila.fi` and its Cloudflare Worker
- Source code, build configuration, and infrastructure code in this repository
- GitHub Actions workflows and composite actions in `.github/`

Out of scope:

- Vulnerabilities in third-party services or dependencies (report them to their maintainers; a dependency that this
  site uses in an exploitable way is in scope)
- Denial-of-service attacks, spam, and social engineering
- Reports from automated scanners without a demonstrated impact
- Missing security headers or best practices without a demonstrated exploit

## Safe Harbor

I will not pursue legal action against anyone who researches and reports vulnerabilities in good faith under this
policy: avoid privacy violations, data destruction, and service disruption, and only interact with accounts and data
you own.
