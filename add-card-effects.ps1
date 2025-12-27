# PowerShell script to add card-effect class to all card divs

$files = Get-ChildItem -Path "client/src/pages" -Filter "*.tsx" -Recurse

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $modified = $false
    
    # Pattern 1: bg-card border rounded without card-effect
    if ($content -match 'className="[^"]*bg-card[^"]*border[^"]*rounded[^"]*"' -and $content -notmatch 'card-effect') {
        $content = $content -replace '(className="[^"]*bg-card[^"]*border[^"]*rounded[^"]*)"', '$1 card-effect"'
        $content = $content -replace '  card-effect"', ' card-effect"'
        $modified = $true
    }
    
    if ($modified) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Updated: $($file.FullName)"
    }
}

Write-Host "`nDone! Card effects added to all card components."
