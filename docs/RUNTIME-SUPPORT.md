# Runtime Support Matrix

This matrix distinguishes detection from execution. Finding a manifest or source file does not prove that the project can run.

| Project type | Detection in Tool Map | Current RepoPilot behavior | Execution status |
|---|---|---|---|
| Static HTML/CSS/JS | HTML entry point and related files | Restricted iframe preview | Partial browser preview |
| Python | .py files, requirements.txt, pyproject.toml | Pyodide browser execution for a selected Python source file | Partial; not a secure sandbox; native packages may not work |
| Node.js | package.json and npm scripts | Script inventory and workspace links | Not run by RepoPilot backend |
| React/Vite/Next.js | package dependencies in package.json | Framework hints, script inventory, StackBlitz/Codespaces links | External runtime only |
| Docker/Compose | Dockerfile and Compose manifest | Configuration detection and suggested commands | Not executed |
| Make | Makefile | Detection and suggested make command | Not executed |
| Java | pom.xml, Gradle files, .java files | Detection and suggested Maven/Gradle commands | Not executed |
| Go | go.mod / .go files | Detection and suggested go run command | Not executed |
| Rust | Cargo.toml / .rs files | Detection and suggested cargo command | Not executed |
| PHP | .php files | Detection and suggested PHP server command | Not executed |
| Jupyter | .ipynb files | Notebook detection | Not executed |
| Android/iOS/macOS native apps | Source/config inspection where supported | Repository inspection/export | Requires matching OS/toolchain |
| Backend/database services | Manifests/configuration may be detected | Repository inspection and guidance | Requires a compatible isolated runtime and services |

## Status vocabulary
- Detected means a filename, manifest, dependency, or configuration matched a heuristic.
- Previewed means an HTML document was rendered in the browser.
- Executed means a runtime process actually ran and returned an exit code.
- Built means a build command completed and returned an exit code.
- Tested means a test command completed and its result is available.
- External workspace means RepoPilot opened another provider; RepoPilot does not know whether the external run succeeded.
- Unsupported means no compatible runtime is configured inside RepoPilot.

## Runtime release gate
Do not advertise a runtime as supported until automated tests verify expected build/test behavior, isolation, network policy, resource limits, cancellation, cleanup, cross-user access denial, and secret redaction. Arbitrary repository scripts are untrusted and must never be launched automatically based only on AI or manifest detection.
