## 2026-08-07 - Rate Limiting on Proxied Environments
**Vulnerability:** Missing proxy IP trust and lack of strict auth endpoint rate limits.
**Learning:** In containerized or reverse-proxied deployments, Express must explicitly trust the proxy header (X-Forwarded-For) via `app.set('trust proxy', 1)`. Without this, rate limiters treat the proxy as the client IP, potentially throttling all clients under a single limit.
**Prevention:** Always enforce a strict 15-request-per-15-minute limiter on critical paths (/auth/register, /auth/login) and set up proxy trust on production-ready APIs.
