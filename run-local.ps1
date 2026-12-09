# Sera local dev launcher (Windows / PowerShell)
# Prereqs: Python 3.11+, Node 20.9+, configured backend/.env and frontend/.env.local.
#
# Usage:  .\run-local.ps1
#         (Ctrl+C to stop both servers.)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

# Backend
$backendDir = Join-Path $root "backend"
$venv = Join-Path $backendDir ".venv"
if (-not (Test-Path $venv)) {
    Write-Host "[Sera] creating Python venv..."
    python -m venv $venv
    & "$venv\Scripts\python.exe" -m pip install --upgrade pip
    & "$venv\Scripts\pip.exe" install -r (Join-Path $backendDir "requirements.txt")
}

$env:SEED_DIR = Join-Path $backendDir "seed"
$env:UPLOAD_DIR = Join-Path $backendDir "data\uploads"

Write-Host "[Sera] starting backend on :8000..."
$backend = Start-Process -PassThru -NoNewWindow `
    -WorkingDirectory $backendDir `
    -FilePath "$venv\Scripts\python.exe" `
    -ArgumentList "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"

# Frontend
$frontendDir = Join-Path $root "frontend"
if (-not (Test-Path (Join-Path $frontendDir "node_modules"))) {
    Write-Host "[Sera] installing frontend deps..."
    Push-Location $frontendDir
    npm ci
    Pop-Location
}

Write-Host "[Sera] starting frontend on :3000..."
$frontend = Start-Process -PassThru -NoNewWindow `
    -WorkingDirectory $frontendDir `
    -FilePath "npm.cmd" `
    -ArgumentList "run", "dev"

Write-Host ""
Write-Host "[Sera] running."
Write-Host "  Chat:  http://localhost:3000"
Write-Host "  Admin: http://localhost:3000/admin   (Firebase admin account)"
Write-Host "  API:   http://localhost:8000/docs"
Write-Host ""
Write-Host "Press Ctrl+C to stop."

try {
    Wait-Process -Id $backend.Id, $frontend.Id
} finally {
    Stop-Process -Id $backend.Id -ErrorAction SilentlyContinue
    Stop-Process -Id $frontend.Id -ErrorAction SilentlyContinue
}
