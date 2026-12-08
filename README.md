# RepoPilot AI

A GitHub-link-driven repository understanding and developer workspace. Paste a public repository URL, inspect its files, discover project tools/manifests, and get a project-specific run/test plan in one place.

## Current workspace capabilities
- Import a public GitHub repository URL using the GitHub REST API.
- Browse and inspect supported text/source files and search the loaded file list.
- Detect common project manifests and technology hints.
- Build a repository tool inventory from package.json scripts, Python manifests, Docker/Compose, Makefile, Go, Rust, Java, PHP, notebooks, HTML entry points, and GitHub Actions workflows.
- Show project scripts and suggested setup/build/test commands in the Tool Map tab.
- Static HTML preview in a restricted iframe.
- Limited Python execution through Pyodide in the browser (internet required; not a security boundary).
- External workspace launch options for GitHub.dev, Codespaces, StackBlitz and Replit where compatible.
- Export imported text files as ZIP.
- GitHub Actions smoke checks and a GitHub Pages deployment workflow.

## Intended user flow
1. Paste a public GitHub repository URL.
2. RepoPilot imports the repository tree and supported text files.
3. Select Analyze or Tool Map to see detected technologies, manifests, scripts, and suggested commands.
4. Select Preview for compatible static HTML, or Run Project to open a suitable workspace/runtime path.
5. Execute build/test commands only in a compatible runtime and inspect its real output there.

Tool Map commands are recommendations; they are not silently executed by the static website. The UI distinguishes detection, preview, execution, build, and test.

## Runtime and security boundary
This version is not yet a universal code execution service. Static HTML can be previewed in the browser. Compatible Python files can be run with Pyodide, which executes in the user's browser and is not a hardened sandbox. Node/React/Vite/Next and other project types are routed to compatible external workspaces; those external launches are not proof that a project successfully built or ran.

The backend API scaffold deliberately keeps job execution disabled and returns 503 EXECUTION_NOT_CONFIGURED. No repository code is executed by that API. Do not run untrusted or sensitive repositories in the browser workspace.

GitHub Pages is static hosting. GitHub Actions runners are temporary CI jobs, not a persistent interactive terminal or API service. A secure universal runner requires a separately deployed, isolated worker (or a local runner controlled by the user), with authorization, resource quotas, network restrictions, cancellation, cleanup, and security testing.

## GitHub-only operating model
The static app can be hosted on GitHub Pages. GitHub Actions provides CI and static-site deployment. GitHub.dev/Codespaces are optional development workspaces and may require sign-in, account eligibility, quotas, or paid usage. See Deployment docs.

## Development and checks
Open index.html in a modern browser or serve the repository with a local static web server. Internet access is required for GitHub imports and browser runtime libraries.

CI currently performs backend JavaScript syntax validation, package metadata validation, and frontend structure/inline-JavaScript smoke checks. These are not full end-to-end browser tests.

## Remaining release gates
- Configure GitHub Pages source as GitHub Actions and merge the reviewed PR before deployment from main.
- Complete desktop/mobile browser QA and real repository compatibility testing.
- Implement a separately isolated execution worker or opt-in local runner.
- Add real build/test job status, logs, cancellation, cleanup, authentication, quotas, and integration tests before claiming universal execution.

See Architecture, Security, Runtime Support, Tool Discovery, and Deployment docs.

## Secrets
Never put provider keys, GitHub tokens, API tokens, or other secrets in frontend JavaScript or a public repository.


## Release status

The feature branch is under active validation. Do not treat a feature as complete until its automated checks and browser-level acceptance tests pass. Universal execution remains disabled until an isolated worker is deployed and security-reviewed.
