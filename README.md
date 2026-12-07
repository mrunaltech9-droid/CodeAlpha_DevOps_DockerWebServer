# CloudOps Infrastructure Status — Containerized Web Server

A responsive HTML5/CSS3/JavaScript infrastructure status portal served via a hardened, non-root **Nginx (`nginx:1.27-alpine`)** Docker container with port mapping, automated `HEALTHCHECK`, log rotation, and Docker Compose orchestration.

## Features
- **Responsive UI** (`src/index.html`, `src/css/styles.css`, `src/js/app.js`) adapting across desktop, tablet, and mobile viewports with dark/light theme support.
- **Interactive Modules**:
  - Live `/health.json` latency probe
  - Status filtering (`All`, `Healthy`, `Degraded`)
  - Monthly Availability & SLA tier calculator (`src/js/metrics.js`)
- **Hardened Nginx Server** (`nginx/nginx.conf`):
  - Runs as unprivileged `nginx` user on port `8080`
  - Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, CSP)
  - Gzip compression and `/health` JSON health check endpoint
- **Container Lifecycle & Health**: `Dockerfile`, `docker-compose.yml`, and `scripts/lifecycle-demo.{sh,ps1}`.

## Folder Structure
```text
04-DevOps_DockerWebServer/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── nginx/
│   └── nginx.conf
├── scripts/
│   ├── lifecycle-demo.ps1
│   ├── lifecycle-demo.sh
│   └── validate-webserver.py
├── src/
│   ├── index.html
│   ├── health.json
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       └── metrics.js
├── tests/
│   └── metrics.test.js
└── *.md
```

## Quick Start
```bash
python3 scripts/validate-webserver.py
node --test tests/metrics.test.js
docker compose up -d --build
```
