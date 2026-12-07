# Installation Guide — Web Server Using Docker

## Prerequisites
- Docker Engine / Docker Desktop `>= 24.0`
- Docker Compose v2 (`docker compose version`)
- Optional for running local unit/validation scripts: Node.js `>= 20.0`, Python `>= 3.10`

## Setup Steps
1. Navigate to the project folder:
   ```bash
   cd 04-DevOps_DockerWebServer
   ```
2. Validate static assets and Docker/Nginx configs:
   ```bash
   python3 scripts/validate-webserver.py
   node --test tests/metrics.test.js
   ```
3. Build and start the container via Docker Compose:
   ```bash
   docker compose up -d --build
   ```
4. Open `http://localhost:8080` in your browser.
