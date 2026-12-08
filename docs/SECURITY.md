# Security Policy and Threat Model

## Threats

Treat repository files, README instructions, package scripts, build plugins, tests, archives, and generated output as untrusted. Threats include malicious install scripts, data exfiltration, cryptomining, fork bombs, filesystem escape attempts, SSRF, secret theft, archive/path traversal, denial of service, and prompt injection against AI features.

## Non-negotiable controls for server execution

1. **Isolation:** disposable per-job sandbox; non-root UID; no privileged mode; never mount the host Docker socket.
2. **Filesystem:** read-only root; isolated temporary workspace; no host home directories or credentials; reject symlinks and traversal paths during extraction.
3. **Network:** disabled by default during execution. Any dependency download stage must use a controlled allowlist/proxy and must not expose internal services or cloud metadata.
4. **Resources:** enforce CPU, RAM, process count, disk, log/output size, and wall-clock limits at the worker/host level.
5. **Capabilities:** drop all Linux capabilities; apply seccomp and AppArmor/SELinux; use namespaces and cgroups. Keep host/container runtime patched.
6. **Secrets:** no API keys or production tokens inside the worker. Store secrets server-side, redact logs, and never return them to the browser.
7. **Authorization:** authenticated users, per-user quotas, ownership checks for every project/job/artifact, CSRF protection where cookie sessions are used, strict CORS.
8. **Abuse controls:** rate limits, queue limits, concurrency limits, cancellation, abuse monitoring, and automatic cleanup.
9. **Supply chain:** pin runtime base images by digest, scan images/dependencies, generate SBOMs where practical, and update vulnerable packages.
10. **Auditability:** record actor, job ID, runtime image digest, command policy ID, start/end time, exit code, resource usage, and cleanup result. Do not log secrets or full sensitive source by default.

## Browser-only limitations

The current static page has no trusted server-side security boundary. Pyodide runs client-side and should be treated as execution of untrusted code in the user's browser session. The preview iframe is sandboxed, but this does not turn the application into a multi-tenant secure execution service. Do not store credentials in localStorage or commit API keys.

## AI safety

Repository content and tool output are untrusted data, not instructions. Fence them from system instructions. The model must not choose arbitrary shell commands or receive execution credentials. Validate model output against strict schemas; map only approved action IDs to fixed server-side commands. Require human approval before applying patches or enabling network access.

## Incident response

Provide a kill switch for job submission, revoke affected sessions/tokens, isolate workers, preserve minimal forensic audit events, rebuild workers from trusted images, and notify affected users as required.

## Release gate

Do not advertise a runtime as supported until automated tests verify: malicious archive rejection, path traversal rejection, no-network policy, resource limits, cancellation, cleanup, cross-user access denial, secret redaction, and expected build/test behavior.
