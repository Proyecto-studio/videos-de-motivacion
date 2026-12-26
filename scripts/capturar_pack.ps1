# Captura out/<pack>/<base>.html con Chrome headless -> PNG y JPG 1080x1920.
# Uso:  powershell -ExecutionPolicy Bypass -File scripts/capturar_pack.ps1 -Pack nova -Bases 01-constancia,02-disciplina
param(
  [Parameter(Mandatory = $true)][string]$Pack,
  [string[]]$Bases = @()
)
$root = (Get-Location).Path -replace "\\", "/"
$dir = "$root/out/$Pack"
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$Bases = @($Bases | ForEach-Object { $_ -split "," } | Where-Object { $_ })
if ($Bases.Count -eq 0) {
  $Bases = Get-ChildItem "$dir\*.html" | Sort-Object Name | ForEach-Object { $_.BaseName }
}
$perfil = "$env:TEMP\opencode\chrome-shot-$Pack"
foreach ($base in $Bases) {
  $out = "$dir/$base.png"
  $url = "file:///$dir/$base.html"
  $argumentos = @(
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1080,1920", "--user-data-dir=$perfil", "--virtual-time-budget=4000",
    "--screenshot=$out", $url
  )
  Start-Process -FilePath $chrome -ArgumentList $argumentos -Wait -WindowStyle Hidden
  Write-Output "capturado $Pack/$base -> $(Test-Path $out)"
}
python -c "
from PIL import Image
import sys
pack, bases = sys.argv[1], sys.argv[2].split(',')
for b in bases:
    p = 'out/' + pack + '/' + b
    im = Image.open(p + '.png').convert('RGB')
    assert im.size == (1080, 1920), im.size
    im.save(p + '.jpg', quality=88)
    print(b, 'jpg ok')
" $Pack ($Bases -join ",")
