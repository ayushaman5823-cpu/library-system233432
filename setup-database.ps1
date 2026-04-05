# ===================================================
# The Living Archive - Database Setup Script
# Run this ONCE to initialize the MySQL database.
# Usage: .\setup-database.ps1 -Password "YourRootPassword"
# ===================================================

param(
    [Parameter(Mandatory=$true)]
    [string]$Password
)

$MYSQL = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
$BACKEND = "$PSScriptRoot\backend"

if (-not (Test-Path $MYSQL)) {
    Write-Error "MySQL not found at $MYSQL. Please update the path."
    exit 1
}

Write-Host "==> [1/6] Creating schema and sample data..." -ForegroundColor Cyan
Get-Content "$BACKEND\schema.sql" | & $MYSQL -u root -p"$Password"

Write-Host "==> [2/6] Creating stored procedures and functions..." -ForegroundColor Cyan
Get-Content "$BACKEND\routines.sql" | & $MYSQL -u root -p"$Password" library_db

Write-Host "==> [3/6] Creating triggers..." -ForegroundColor Cyan
Get-Content "$BACKEND\triggers.sql" | & $MYSQL -u root -p"$Password" library_db

Write-Host "==> [4/6] Creating views..." -ForegroundColor Cyan
Get-Content "$BACKEND\views.sql" | & $MYSQL -u root -p"$Password" library_db

Write-Host "==> [5/6] Creating events and cursors..." -ForegroundColor Cyan
Get-Content "$BACKEND\events_cursors.sql" | & $MYSQL -u root -p"$Password" library_db

Write-Host "==> [6/6] Creating application user roles (DCL)..." -ForegroundColor Cyan
Get-Content "$BACKEND\users_roles.sql" | & $MYSQL -u root -p"$Password"

Write-Host ""
Write-Host "✅ Database setup complete!" -ForegroundColor Green
Write-Host "   You can now run the app: double-click start-servers.bat"
