# RepoPilot AI

A browser-based GitHub repository explorer and preview workspace, with GitHub-native CI checks and a staged path toward secure multi-language execution.

## Current capabilities

- Import a public GitHub repository URL through the GitHub REST API.
- Browse and inspect supported text/source files.
- Basic extension and framework hints.
- Static HTML preview in a restricted iframe.
- Python execution through Pyodide in the browser (internet required; not a security boundary).
- External launch links for GitHub.dev, GitHub Codespaces, StackBlitz, Replit, and developer utilities.
- Export imported text files as ZIP.
- GitHub Actions workflow for frontend/backend smoke checks.
- GitHub Pages deployment workflow (publishes from `main` after Pages is configured to use GitHub Actions).

## GitHub-only operating model

The static app is hosted by GitHub Pages. GitHub Actions provides repository CI and static-site deployment. GitHub.dev/Codespaces are optional GitHub-hosted development workspaces and may require sign-in, account eligibility, quotas, or paid usage.

GitHub Pages is static hosting. It does **not** host a persistent Node API, Docker daemon, interactive terminal service, database, or always-on job queue. A GitHub Actions runner is an ephemeral CI job runner, not a backend service for browser requests.

## Execution and security boundary

This repository does **not** yet provide a secure universal runtime. The backend API scaffold deliberately keeps job execution disabled and returns `503 EXECUTION_NOT_CONFIGURED`. No repository code is executed by that API. React/Node builds, backend services, compiled languages, mobile apps, and OS-specific tools need an appropriate runtime/workspace.

Do not use browser-side execution for untrusted or sensitive repositories. Pyodide runs inside the browser page and is not equivalent to a hardened sandbox. The HTML preview uses a sandboxed iframe, but that alone does not make every imported asset trustworthy. External launchers may require accounts, setup, and compatible plans.

## Development and checks

Open `index.html` in a modern browser or serve the repository with a local static web server. Internet access is needed for GitHub imports and browser runtime libraries.

GitHub Actions runs:
- Backend JavaScript syntax validation.
- Backend package metadata validation.
- Frontend required-element and inline-JavaScript syntax smoke checks.
- GitHub Pages artifact preparation and deployment from `main`.

## Remaining work

- Configure GitHub Pages source as **GitHub Actions** in repository Settings.
- Merge the reviewed deployment workflow into `main) before the main-branch deployment can publish.
- Complete browser QA on desktop and mobile.
- Design and implement an explicitly authorized, isolated execution model. GitHub Pages alone cannot provide this service.
- Add actual integration tests and verified runtime support before advertising more languages as executable.

See [Architecture](docs/ARCHITECTURE.md), [Security](docs/SECURITY.md), [Runtime Support](docs/RUNTIME-SUPPORT.md), and [Deployment](docs/DEPLOYMENT.md).

## Secrets

Never put provider keys, GitHub tokens, API tokens, or other secrets in frontend JavaScript or a public repository.
