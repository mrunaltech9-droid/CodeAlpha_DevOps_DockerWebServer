# Demonstration Script — Web Server Using Docker

## 1. Show Responsive Web Application & Nginx Hardening (1 minute)
- Display `src/index.html`, `src/css/styles.css`, and `nginx/nginx.conf` (port `8080`, security headers, `/health` endpoint).
- Display `Dockerfile` (`nginx:1.27-alpine`, non-root `USER nginx`, `HEALTHCHECK`).

## 2. Run Local Automated Validation & JS Tests (1 minute)
```bash
python3 scripts/validate-webserver.py
node --test tests/metrics.test.js
```

## 3. Execute Container Lifecycle Demo (2 minutes, on Docker host)
```bash
docker compose up -d --build
docker ps
docker inspect --format='{{.State.Health.Status}}' cloudops-webserver
docker logs --tail 15 cloudops-webserver
```
- Open `http://localhost:8080` in a browser, toggle dark/light theme, filter services (`Healthy`/`Degraded`), click **Run Health Probe**, and calculate SLA availability.
- Resize browser window to mobile width to demonstrate responsive grid behavior.
- Clean up with `docker compose down`.
