# Check if running as administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "Requesting administrator privileges..." -ForegroundColor Yellow
    Start-Process powershell.exe -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`"" -Verb RunAs
    exit
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting MongoDB Service" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

try {
    $service = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
    
    if ($null -eq $service) {
        Write-Host "MongoDB service not found!" -ForegroundColor Red
        Write-Host ""
        Write-Host "Trying to start MongoDB manually..." -ForegroundColor Yellow
        Start-Process "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" -ArgumentList "--dbpath C:\data\db"
        Write-Host "MongoDB started manually!" -ForegroundColor Green
    }
    elseif ($service.Status -eq 'Running') {
        Write-Host "MongoDB is already running!" -ForegroundColor Green
    }
    else {
        Start-Service -Name MongoDB
        Write-Host "MongoDB service started successfully!" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "MongoDB is now running!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You can now run: npm run dev" -ForegroundColor Yellow
    Write-Host ""
}
catch {
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Trying alternative method..." -ForegroundColor Yellow
    
    # Create data directory if it doesn't exist
    if (-not (Test-Path "C:\data\db")) {
        New-Item -ItemType Directory -Path "C:\data\db" -Force | Out-Null
        Write-Host "Created data directory: C:\data\db" -ForegroundColor Green
    }
    
    # Start MongoDB manually
    Write-Host "Starting MongoDB manually..." -ForegroundColor Yellow
    Start-Process "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" -ArgumentList "--dbpath C:\data\db"
    Write-Host "MongoDB started!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
