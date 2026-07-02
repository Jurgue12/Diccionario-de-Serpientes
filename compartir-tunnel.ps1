# Comparte la guía — enlace público loca.lt + WiFi local
$Puerto = 8080
$Directorio = Split-Path -Parent $MyInvocation.MyCommand.Path

$IpLocal = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {
  $_.IPAddress -like "192.168.*" -or $_.IPAddress -like "10.*"
} | Select-Object -First 1).IPAddress

$IpPublica = try {
  (Invoke-RestMethod -Uri "https://api.ipify.org" -TimeoutSec 8).Trim()
} catch { "(abra https://api.ipify.org en el navegador)" }

Write-Host ""
Write-Host "=== Serpientes de Costa Rica — Enlace publico ===" -ForegroundColor Green
Write-Host ""
Write-Host "OPCION WiFi (misma red):" -ForegroundColor Cyan
if ($IpLocal) { Write-Host "  http://${IpLocal}:${Puerto}" -ForegroundColor Yellow }
Write-Host ""
Write-Host "OPCION PUBLICA — copie el enlace que aparece abajo (....loca.lt)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Si pide CONTRASEÑA en loca.lt, ingrese esta IP:" -ForegroundColor Yellow
Write-Host "  $IpPublica" -ForegroundColor White
Write-Host ""
Write-Host "NO CIERRE esta ventana. Ctrl+C para detener." -ForegroundColor Red
Write-Host ""

Set-Location $Directorio

$puertoEnUso = Get-NetTCPConnection -LocalPort $Puerto -State Listen -ErrorAction SilentlyContinue
$serveJob = $null

if (-not $puertoEnUso) {
  Write-Host "Iniciando servidor..." -ForegroundColor Gray
  $serveJob = Start-Job -ScriptBlock {
    param($dir, $port)
    Set-Location $dir
    npx --yes serve -l $port -n 2>&1
  } -ArgumentList $Directorio, $Puerto
  Start-Sleep -Seconds 4
} else {
  Write-Host "Servidor ya activo en puerto $Puerto." -ForegroundColor Gray
}

npx --yes localtunnel --port $Puerto

if ($serveJob) {
  Stop-Job $serveJob -ErrorAction SilentlyContinue
  Remove-Job $serveJob -ErrorAction SilentlyContinue
}
