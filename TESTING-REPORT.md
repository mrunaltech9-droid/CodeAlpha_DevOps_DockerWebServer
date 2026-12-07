# Testing Report — Web Server Using Docker

## Test Environment
- **OS**: Windows 11 (amd64)
- **Node.js**: v24.21.0
- **Python**: 3.14.7
- **Unavailable Infrastructure in Sandbox**: Docker Engine / Docker Compose daemon

## Executed Checks & Actual Results
1. **Asset, Nginx, Dockerfile & Compose Validation (`py scripts/validate-webserver.py`)**
   - Status: **PASSED** (Exit Code `0`)
   - Verified all 9 required source/config/test files.
   - Verified `src/health.json`, `nginx/nginx.conf` (`listen 8080;`, `server_tokens off;`, security headers, `/health` route), `Dockerfile` (`FROM nginx:1.27-alpine`, `USER nginx`, `EXPOSE 8080`, `HEALTHCHECK`), and `docker-compose.yml` (`8080:8080`, `healthcheck:`, `unless-stopped`).
2. **Client Logic & HTML Asset Tests (`node --test tests/metrics.test.js`)**
   - Status: **PASSED** (`4/4` tests passed, `0` failed)
   - Verified service summary counters, SLA availability math/tiers, invalid downtime `RangeError` handling, and HTML viewport/asset links.

## Not Executed (External Infrastructure Required)
- `docker build`, `docker compose up -d`, container `HEALTHCHECK` inspection, `docker logs`, and live browser rendering on `http://localhost:8080` could not be executed in this sandbox because Docker is not installed.

## Recorded Evidence
- `../Evidence/04-DevOps_DockerWebServer/validation-and-unit-tests.txt`
