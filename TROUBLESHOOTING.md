# Troubleshooting Guide — Web Server Using Docker

| Symptom | Root Cause | Resolution |
| :--- | :--- | :--- |
| `bind: address already in use` on port `8080` | Another local process is listening on port `8080` | Change host port mapping in `docker-compose.yml` to `"8081:8080"` or stop the conflicting process. |
| Container status shows `unhealthy` | Nginx failed to start or `/health` endpoint unreachable | Check `docker logs cloudops-webserver` and verify `nginx/nginx.conf` syntax (`docker exec cloudops-webserver nginx -t`). |
| `Permission denied` on `/var/run/nginx.pid` | Nginx running as non-root user writing PID to `/var/run` | `nginx/nginx.conf` sets `pid /tmp/nginx.pid;` and writes temp paths under `/tmp/` to support non-root `USER nginx`. |
| Browser blocks inline scripts or styles | Strict `Content-Security-Policy` header | Keep all CSS and JS in external files (`css/styles.css`, `js/*.js`) rather than inline tags. |
| Changes to `src/` do not appear in running container | Cached Docker image layer | Rebuild with `docker compose up -d --build`. |
