"""Validates HTML, CSS, JSON, Nginx config, Dockerfile, and Docker Compose files."""

import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent

REQUIRED = [
    "Dockerfile",
    "docker-compose.yml",
    "nginx/nginx.conf",
    "src/index.html",
    "src/css/styles.css",
    "src/js/metrics.js",
    "src/js/app.js",
    "src/health.json",
    "tests/metrics.test.js",
]

errors = []
for rel in REQUIRED:
    p = ROOT / rel
    if not p.is_file():
        errors.append(f"Missing required file: {rel}")
    else:
        print(f"[OK]   Found {rel}")

health_data = json.loads((ROOT / "src/health.json").read_text(encoding="utf-8"))
if health_data.get("status") != "healthy":
    errors.append("src/health.json must have status == 'healthy'")
else:
    print("[OK]   src/health.json is valid JSON with status=healthy")

nginx_conf = (ROOT / "nginx/nginx.conf").read_text(encoding="utf-8")
for directive in ("listen 8080;", "server_tokens off;", "X-Frame-Options", "X-Content-Type-Options", "location = /health"):
    if directive not in nginx_conf:
        errors.append(f"nginx/nginx.conf missing '{directive}'")
    else:
        print(f"[OK]   nginx/nginx.conf contains '{directive}'")

dockerfile = (ROOT / "Dockerfile").read_text(encoding="utf-8")
for directive in ("FROM nginx:1.27-alpine", "USER nginx", "EXPOSE 8080", "HEALTHCHECK"):
    if directive not in dockerfile:
        errors.append(f"Dockerfile missing '{directive}'")
    else:
        print(f"[OK]   Dockerfile contains '{directive}'")

compose = (ROOT / "docker-compose.yml").read_text(encoding="utf-8")
for directive in ("8080:8080", "healthcheck:", "unless-stopped"):
    if directive not in compose:
        errors.append(f"docker-compose.yml missing '{directive}'")
    else:
        print(f"[OK]   docker-compose.yml contains '{directive}'")

if errors:
    for err in errors:
        print(f"[FAIL] {err}", file=sys.stderr)
    raise SystemExit(1)

print("[PASS] Web server static assets, Nginx config, Dockerfile, and Compose manifest validated.")
