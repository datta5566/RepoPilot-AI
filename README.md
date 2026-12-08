# RepoPilot AI

A browser-based GitHub repository explorer and preview tool, with a staged path toward secure multi-language execution.

## Current capabilities

- Import a public GitHub repository URL through the GitHub REST API.
- Browse and inspect selected text/source files.
- Basic extension and framework hints.
- Static HTML preview in a restricted iframe.
- Python execution through Pyodide in the browser (internet required; not a security boundary).
- External launch links for StackBlitz, GitHub Codespaces, Replit, and developer utilities.
- Export imported text files as ZIP.

## Important execution boundary

The current GitHub Pages/browser deployment is **not** a secure universal runtime. It does not host Docker containers, a backend job queue, package installation services, or isolated build workers. React/Node, backend services, compiled languages, mobile apps, and OS-specific tools cannot be reliably run inside this static page. External launchers may require accounts, setup, and compatible plans.

Do not use browser-side execution for untrusted or sensitive repositories. Pyodide runs inside the browser page and is not equivalent to a hardened server sandbox. The HTML preview uses a sandboxed iframe, but that alone does not make every imported asset trustworthy.

## Roadmap

1. Browser UX and repository import hardening.
2. Backend API, authenticated jobs, and per-job workspace.
3. Disposable isolated execution workers for approved runtimes.
4. Runtime images, dependency caching, resource quotas, and live logs.
5. Security scanning, audit events, retention controls, and admin policy.
6. End-to-end tests and deployment hardening.

See [Architecture](docs/ARCHITECTURE.md), [Security](docs/SECURITY.md), and [Runtime Support](docs/RUNTIME-SUPPORT.md).

## Deployment status

The static frontend can be hosted on GitHub Pages. A real execution backend must be deployed separately; never put provider keys, GitHub tokens, or other secrets in frontend JavaScript or a public repository.

## Development

Open `index.html` in a modern browser or serve the repository with a local static web server. Internet access is needed for GitHub imports and browser runtime libraries.

## License

Add or confirm a license before redistributing this project.
