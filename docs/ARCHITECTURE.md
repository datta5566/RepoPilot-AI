# RepoPilot AI — Target Architecture

## Product experience

Keep the user flow simple:

1. Paste a public GitHub URL or upload a ZIP.
2. RepoPilot inspects manifests and identifies the stack.
3. It explains what it detected and what it needs to run.
4. The user reviews the command and permissions.
5. The user presses **Run**.
6. A job page shows queued/running/completed/failed status, logs, preview URL, and cleanup status.

The UI must distinguish **Preview**, **Analyze**, **Build**, **Run**, and **Test**. Never label a static preview as a successful application run.

## Components

- **Frontend:** static web app / dashboard; no secrets or privileged execution.
- **API gateway:** authentication, schema validation, request limits, CSRF/CORS controls.
- **Repository service:** shallow clone/download; disable Git hooks and submodules; reject symlinks and path traversal; enforce file-count, size, and timeout limits.
- **Job queue:** bounded queue, idempotent job IDs, cancellation, expiry.
- **Sandbox manager:** creates one disposable worker per job.
- **Runtime images:** pinned, minimal images for Node.js, Python, Java, Go, Rust, PHP, Ruby, and C/C++.
- **Artifact service:** stores build output with short-lived signed URLs.
- **Observability:** structured logs, metrics, audit trail, and health checks.

## Execution lifecycle

`created → queued → preparing → running → collecting → completed|failed|cancelled → destroyed`

Every terminal state must trigger workspace cleanup. A TTL watchdog cleans up abandoned jobs.

## Sandbox baseline

- Dedicated unprivileged user; never run user code as root.
- Read-only base filesystem; only a per-job temporary workspace is writable.
- Drop Linux capabilities; no privileged containers; no host Docker socket.
- Network disabled by default. If package installation is required, use a controlled dependency-fetch stage or allowlisted proxy, then execute offline.
- CPU, memory, PID, disk, output, and wall-clock quotas.
- Seccomp/AppArmor or equivalent host policy; namespaces/cgroups; patched host kernel.
- No host paths, cloud metadata endpoints, or production credentials mounted.
- Separate worker pool from the API process and database.
- Destroy worker after result collection.

Containers alone are not a perfect isolation boundary. For hostile multi-tenant workloads, consider microVM isolation (e.g. Firecracker/Kata) and independent security review.

## Runtime strategy

Use pinned runtime images and manifest-based detection. Never blindly execute a guessed command. Show the detected command, source manifest, required ports, and permissions before launch. Support a curated allowlist of build/test commands; reject shell metacharacter injection by passing argument arrays rather than concatenated shell strings.

## API outline

- `POST /api/v1/projects/import` — create project from validated source.
- `POST /api/v1/jobs` — submit a reviewed run/build/test job.
- `GET /api/v1/jobs/{jobId}` — status and summary.
- `GET /api/v1/jobs/{jobId}/events` — authenticated SSE logs.
- `POST /api/v1/jobs/{jobId}/cancel` — cancel job.
- `DELETE /api/v1/jobs/{jobId}` — delete job and artifacts.
- `GET /api/v1/health` — non-sensitive health information.

All job endpoints must verify project ownership and authorization.
