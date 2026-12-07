# Testing Report — Web Server Using Docker

## Test Environment
- **OS**: Windows 11 (amd64)
- **Node.js**: v24.21.0
- **Python**: 3.14.7

## 1. Successfully Tested (Locally Verified)
- **`py scripts/validate-webserver.py`** — **PASSED** (Exit Code `0`, 22 assertions): Verified all 9 source/config/test files, valid `src/health.json`, hardened `nginx/nginx.conf` (`listen 8080;`, `server_tokens off;`, security headers, `/health` endpoint), `Dockerfile` (`nginx:1.27-alpine`, `USER nginx`, `EXPOSE 8080`, `HEALTHCHECK`), and `docker-compose.yml` (`8080:8080`, `healthcheck:`, `unless-stopped`).
- **`node --test tests/metrics.test.js`** — **PASSED** (`4/4` tests passed, `0` failed): Verified `summarizeServices`, `calculateMonthlyAvailability`, invalid input `RangeError` handling, and HTML asset/viewport references.

## 2. Implemented But Untested Locally
- `docker compose config`, `docker compose up -d --build`, `docker ps`, `docker inspect`, `docker logs`.
- Live Nginx HTTP responses and `HEALTHCHECK` status inside the container.
- Live browser rendering and responsive UI verification at `http://localhost:8080`.

## 3. Blocked By External Requirements
- **Docker Desktop / Docker Engine**: Not installed on this machine (`docker` and `docker-compose` not found).

## Recorded Evidence
- `../Evidence/04-DevOps_DockerWebServer/validation-and-unit-tests.txt`
