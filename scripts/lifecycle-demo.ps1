$ErrorActionPreference = "Stop"
$ImageName = "cloudops-webserver:1.0.0"
$ContainerName = "cloudops-webserver"

Write-Host "1. Building Docker image..."
docker build -t $ImageName .

Write-Host "2. Starting container on port 8080..."
docker rm -f $ContainerName 2>$null | Out-Null
docker run -d --name $ContainerName -p 8080:8080 $ImageName

Write-Host "3. Checking container status & health..."
Start-Sleep -Seconds 6
docker ps --filter "name=$ContainerName"
docker inspect --format='Health Status: {{.State.Health.Status}}' $ContainerName

Write-Host "4. Verifying HTTP endpoints..."
Invoke-RestMethod -Uri "http://127.0.0.1:8080/health" | ConvertTo-Json -Compress
(Invoke-WebRequest -Uri "http://127.0.0.1:8080/" -UseBasicParsing).StatusCode

Write-Host "5. Reading container logs..."
docker logs --tail 20 $ContainerName

Write-Host "6. Stopping and removing container..."
docker stop $ContainerName
docker rm $ContainerName
Write-Host "[PASS] Docker container lifecycle demonstration completed."
