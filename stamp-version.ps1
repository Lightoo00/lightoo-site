# Called by publish-site.bat: changes the ?v=... number on style.css / config.js / app.js in index.html
# so browsers always load the newest files after an update (GitHub Pages caches files for 10 minutes).
$p = Join-Path $PSScriptRoot 'index.html'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$s = [System.IO.File]::ReadAllText($p, $utf8)
$v = Get-Date -Format 'yyyyMMddHHmmss'
$s = [regex]::Replace($s, '(\.(?:css|js))\?v=\w+', ('${1}?v=' + $v))
[System.IO.File]::WriteAllText($p, $s, $utf8)
Write-Host "Cache version set to $v"
