# GitHub-Native Deployment and Execution Boundaries

## Static website deployment

The repository includes `.github/workflows/pages.yml`. It prepares the static `index.html` site and deploys it to GitHub Pages only from the `main` branch. The workflow is present on the development branch; it will not publish until the reviewed changes are merged into `main` and Pages is configured.

### One-time repository setting

1. Open repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Merge the reviewed PR into `main`.
4. Open the **Actions** tab and inspect the **Deploy RepoPilot AI to GitHub Pages** run.
5. Use the site URL shown by the successful deployment. Do not assume a URL before GitHub reports it.

GitHub Pages serves static files. It does not run a persistent backend or Docker daemon.

## GitHub Actions CI

The `.github/workflows/ci.yml` workflow checks backend JavaScript syntax, package metadata, required frontend elements, the preview iframe sandbox attribute, and inline frontend JavaScript syntax. These are smoke checks, not end-to-end browser tests or proof that every project type works.

GitHub-hosted Actions runners are temporary CI environments. They can build/test code as part of an authorized workflow, but they are not a persistent API service that the Pages frontend can call as an interactive terminal.

## Current API scaffold

The API currently provides a health endpoint and an authenticated placeholder job endpoint. Job submission deliberately returns HTTP 503 with `EXECUTION_NOT_CONFIGURED`. No repository code is executed by this API.

## What is still required for secure arbitrary execution

A separate worker service and threat-model review are still required before arbitrary untrusted repository code can run. Required controls include disposable per-job isolation, non-root execution, no host mounts, no Docker socket, network disabled by default, CPU/RAM/PID/disk/time/output quotas, syscall restrictions, cancellation, TTL cleanup, ownership checks, audit logs, and secret redaction. Containers alone may not be sufficient for hostile multi-tenant workloads; evaluate microVM isolation.

Do not expose a terminal endpoint or arbitrary command parameter. The system must accept only validated repository references and a strict runtime/command policy. Use argument arrays, not shell string concatenation.

## Security and costs

- Keep workflow permissions least-privilege.
- Keep secrets in GitHub Actions secrets or a dedicated secret manager; never commit them.
- Review third-party Actions and pin them to immutable commit SHAs before production use.
- Check GitHub Actions included minutes, storage, concurrency, and billing for the account.
- GitHub Pages has published size, bandwidth, and build limits; it is static hosting, not SaaS backend hosting.

These GitHub-native workflows avoid provisioning a separate VPS for the static app and CI checks, but they do not replace a secure persistent execution backend.
