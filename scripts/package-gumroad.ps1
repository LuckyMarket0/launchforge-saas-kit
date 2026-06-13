$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$OutZip = Join-Path (Split-Path -Parent $Root) "launchforge-saas-kit-v1.0.0.zip"
$Staging = Join-Path $env:TEMP "launchforge-gumroad-pack"
$Target = Join-Path $Staging "launchforge-saas-kit"

if (Test-Path $Staging) { Remove-Item $Staging -Recurse -Force }
if (Test-Path $OutZip) { Remove-Item $OutZip -Force }

New-Item -ItemType Directory -Path $Target -Force | Out-Null

$ExcludeDirs = @("node_modules", ".next", ".git", "dist", "out")
$ExcludeFiles = @(".env", ".env.local")

Get-ChildItem -Path $Root -Force | ForEach-Object {
    if ($ExcludeDirs -contains $_.Name) { return }
    if ($_.Name -like "*.zip") { return }
    Copy-Item -Path $_.FullName -Destination (Join-Path $Target $_.Name) -Recurse -Force
}

# Remove excluded nested dirs if copied
foreach ($dir in $ExcludeDirs) {
    $p = Join-Path $Target $dir
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}

Compress-Archive -Path $Target -DestinationPath $OutZip -Force
Remove-Item $Staging -Recurse -Force

Write-Host "Created: $OutZip"
Write-Host "Upload this file to Gumroad."
