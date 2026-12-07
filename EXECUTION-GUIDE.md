# Execution Guide — Web Server Using Docker

## 1. Build & Run Using Docker Compose (Recommended)
```bash
docker compose up -d --build
docker compose ps
docker compose logs -f cloudops-web
```

## 2. Container Lifecycle Commands (Docker CLI)
```bash
# Build image
docker build -t cloudops-webserver:1.0.0 .

# Run detached with port mapping 8080:8080
docker run -d --name cloudops-webserver -p 8080:8080 cloudops-webserver:1.0.0

# Verify container status & health
docker ps --filter "name=cloudops-webserver"
docker inspect --format='{{.State.Health.Status}}' cloudops-webserver

# Inspect logs and execute shell check inside container
docker logs --tail 25 cloudops-webserver
docker exec cloudops-webserver wget -qO- http://127.0.0.1:8080/health

# Stop & clean up
docker stop cloudops-webserver
docker rm cloudops-webserver
```

Or run the automated lifecycle demo script:
```bash
./scripts/lifecycle-demo.sh
# Windows PowerShell:
# .\scripts\lifecycle-demo.ps1
```

## Expected Output
- `docker inspect` prints `healthy`.
- `GET http://127.0.0.1:8080/health` returns `{"status":"healthy","server":"nginx-alpine","port":8080}`.
- Opening `http://127.0.0.1:8080` renders the CloudOps Infrastructure Status portal with `Health: HEALTHY`.
