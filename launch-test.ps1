$base    = "https://quiz.desafiodopingao.com.br"
$room    = "TESTE"
$players = 2

$urls = @(
    ($base + "/host.html?room=" + $room),
    ($base + "/tv.html?room=" + $room)
)
for ($i = 1; $i -le $players; $i++) {
    $urls += ($base + "/player.html?room=" + $room + "&name=Jogador" + $i)
}

Write-Host "Abrindo $($urls.Count) abas para sala $room" -ForegroundColor Yellow

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$edge   = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

if (Test-Path $chrome) {
    Start-Process $chrome -ArgumentList ($urls -join " ")
} elseif (Test-Path $edge) {
    Start-Process $edge -ArgumentList ($urls -join " ")
} else {
    foreach ($url in $urls) {
        Start-Process $url
        Start-Sleep -Milliseconds 400
    }
}

Write-Host "Pronto!" -ForegroundColor Green
