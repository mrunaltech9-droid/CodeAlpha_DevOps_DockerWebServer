# Project Overview — Web Server Using Docker

## Objective
Design, containerize, configure, and verify a lightweight responsive web server using Docker, Docker Compose, and Nginx Alpine with explicit health checks, port mapping, and security hardening.

## Problem Being Solved
Deploying static web applications directly on host OS web servers creates configuration drift and port/permission conflicts across environments. Packaging the HTML/CSS/JS bundle together with an explicit `nginx.conf` inside an Alpine Docker image ensures identical runtime behavior across development, staging, and production hosts.

## Technology Stack
- **Frontend**: HTML5, CSS3 (Grid/Flexbox + media queries), Vanilla JS
- **Web Server**: `nginx:1.27-alpine` (~45 MB image footprint)
- **Containerization**: Docker + Docker Compose v2
- **Testing & Validation**: Node.js `node:test` (`tests/metrics.test.js`) + Python config validator (`scripts/validate-webserver.py`)

## Security & Best Practices
- Non-root container execution (`USER nginx`) listening on unprivileged port `8080`.
- `server_tokens off;` to avoid leaking Nginx version banners.
- Security response headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict CSP).
- Log rotation (`max-size: 10m`, `max-file: 3`) in `docker-compose.yml` to prevent disk exhaustion.

## Future Improvements
- Add a multi-stage asset minification build step if introducing TypeScript or SCSS.
- Front the container with TLS termination (Caddy/Traefik/Cloud Load Balancer) in production.
