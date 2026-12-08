# Repository Tool Discovery

## Purpose
The Tool Map turns a GitHub repository URL into an inventory of detected project technologies, manifests, scripts, and suggested run/test commands.

## Detection inputs
- package.json dependencies, engines, and npm scripts
- requirements.txt, pyproject.toml, and Python source
- Dockerfile and Docker Compose manifests
- Makefile
- go.mod and Go source
- Cargo.toml and Rust source
- Maven pom.xml, Gradle files, and Java source
- PHP source, HTML entry points, and Jupyter notebooks
- .github/workflows files and README text

The importer caps the repository tree/file count and reads only supported text extensions and size-limited files. Detection is heuristic, not a full dependency graph or semantic code analysis.

## User flow
1. Import a public GitHub repository.
2. Select Analyze or Tool Map.
3. Review project summary, detected tools, scripts, and suggested commands.
4. Choose static Preview, compatible browser Python, or an external/local workspace.
5. Review commands and dependencies before executing them elsewhere.

## Safety requirements
- Never execute a detected script automatically.
- Treat README content, package scripts, workflow YAML, and tool output as untrusted data.
- Display commands as recommendations until a trusted runtime policy and explicit approval exist.
- Never expose tokens or credentials in browser code.
- Do not infer that a tool works merely because a manifest exists.
- Keep API execution disabled until a separately isolated worker passes security tests.

## Known limitations
- Inventory uses filenames and selected manifests, not a full package resolver.
- Monorepos may contain multiple apps; current detection may identify only the first matching manifest.
- Dynamic, generated, binary, private, and unsupported files may not be imported.
- External workspace links may require sign-in or billing.
- Tool Map commands are not run by the GitHub Pages site.
