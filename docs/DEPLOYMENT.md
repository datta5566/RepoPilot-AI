# Deployment Checklist

## Current backend scaffold

The API currently provides a health endpoint and an authenticated placeholder job endpoint. Job submission deliberately returns HTTP 503 with `EXECUTION_NOT_CONFIGURED`. This is intentional: it prevents the product from pretending to run untrusted code before an isolated worker exists.

## Deploy API scaffold

1. Provision a dedicated Linux VM or container host. Do not deploy the execution worker on the same host as personal files or production databases.
2. Install Docker Engine and the Compose plugin from the official vendor instructions.
3. Copy `.env.example` to an environment file outside Git; generate a long random `REPOPILOT_API_TOKEN` and set the exact `ALLOWED_ORIGIN`.
4. Run `docker compose build` and `docker compose up -d`.
5. Place a TLS reverse proxy in front of the API. Do not expose port 8080 publicly; Compose binds it to loopback.
6. Verify `GET /health`. The response must state execution is disabled.
7. Verify unauthenticated `POST /api/v1/jobs` is rejected and authenticated job submission returns `503 EXECUTION_NOT_CONFIGURED`.
8. Keep logs, secrets, backups, and environment files out of the public repository.

## Before enabling any code execution

A separate worker service must be implemented and independently tested with disposable per-job isolation, non-root execution, no host mounts, no Docker socket, network disabled by default, CPU/RAM/PID/disk/time/output quotas, syscall restrictions, cancellation, TTL cleanup, ownership checks, audit logs, and secret redaction. Containers alone may not be sufficient for hostile multi-tenant workloads; evaluate microVM isolation.

Do not expose a terminal endpoint or arbitrary command parameter. The API must accept only validated repository references and a strict runtime/command policy. Use argument arrays, not shell string concatenation.

## Required secrets and infrastructure

- A dedicated VM/container host and TLS endpoint.
- A strong API token stored in the host secret manager.
- Exact frontend origin.
- Monitoring, log retention, backups, patching, and incident response ownership.

These are deployment prerequisites, not values to commit into source control.
