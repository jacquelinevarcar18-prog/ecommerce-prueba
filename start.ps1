# Script para iniciar el proyecto con Node.js configurado
$env:Path = "C:\Users\nem.jacquelinev\AppData\Roaming\nvm\v24.14.0;$env:Path"

Write-Host "Node.js configurado correctamente" -ForegroundColor Green
Write-Host "Node version: $(node --version)" -ForegroundColor Cyan
Write-Host "npm version: $(npm --version)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Iniciando servidor de desarrollo..." -ForegroundColor Yellow
Write-Host ""

npm run dev
