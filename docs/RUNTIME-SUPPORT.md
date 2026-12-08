# Runtime Support Matrix

This matrix describes the current browser application, not a future backend promise.

| Project type | Current behavior | True run support |
|---|---|---|
| Static HTML/CSS/JS | Restricted iframe preview | Partial; browser preview only |
| Python | Pyodide browser execution for compatible scripts | Partial; not a secure server sandbox; native packages may not work |
| Node.js / React / Vite / Next.js | External StackBlitz/Codespaces/Replit links | External environment only |
| Java, C, C++, Go, Rust, PHP, Ruby | External Codespaces link or export | Not executed by current app |
| Android/iOS/macOS native apps | Repository inspection/export | Requires matching OS/toolchain; not browser-runnable |
| Docker/backend services | Repository inspection/export | Requires backend worker infrastructure |

## Rules for honest status

- **Previewed** means an HTML document was rendered.
- **Executed** means a runtime process actually ran and returned an exit code.
- **Built** means a build command completed with an exit code.
- **Tested** means a test command completed and its exit code/results are available.
- **Unsupported** means no compatible runtime is configured.
- External launch links are not proof of successful execution.

A future backend should add a runtime only after its image, resource limits, network policy, cancellation, cleanup, and integration tests pass.
