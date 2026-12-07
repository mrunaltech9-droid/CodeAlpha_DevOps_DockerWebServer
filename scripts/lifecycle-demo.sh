#!/usr/bin/env sh
set -eu

IMAGE_NAME="cloudops-webserver:1.0.0"
CONTAINER_NAME="cloudops-webserver"

echo "1. Building Docker image..."
docker build -t "$IMAGE_NAME" .

echo "2. Starting container on port 8080..."
docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
docker run -d --name "$CONTAINER_NAME" -p 8080:8080 "$IMAGE_NAME"

echo "3. Waiting for container health check..."
sleep 6
docker ps --filter "name=$CONTAINER_NAME"
docker inspect --format='Health Status: {{.State.Health.Status}}' "$CONTAINER_NAME"

echo "4. Testing endpoints..."
curl -fsS http://127.0.0.1:8080/health
echo ""
curl -fsSI http://127.0.0.1:8080/ | head -n 10

echo "5. Inspecting container logs..."
docker logs --tail 20 "$CONTAINER_NAME"

echo "6. Lifecycle cleanup (stop & remove)..."
docker stop "$CONTAINER_NAME"
docker rm "$CONTAINER_NAME"
echo "[PASS] Docker container lifecycle demonstration completed."
