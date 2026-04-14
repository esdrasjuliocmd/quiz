# ============================================================
# deploy.ps1 — Deploy completo do Desafio Bíblico do Pingão
# Executa: .\deploy.ps1
# ============================================================

Write-Host ""
Write-Host "🚀  Desafio Bíblico do Pingão — Deploy" -ForegroundColor Cyan
Write-Host "─────────────────────────────────────────" -ForegroundColor DarkGray
Write-Host ""

# 1. Worker (backend: WebSocket + Durable Objects)
Write-Host "⚙️   [1/2] Deploying Worker (backend)..." -ForegroundColor Yellow
npx wrangler deploy
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌  Erro no deploy do Worker. Abortando." -ForegroundColor Red
    exit 1
}

Write-Host ""

# 2. Pages (frontend: HTML, CSS, admin, host, tv, player)
Write-Host "🌐  [2/2] Deploying Pages (frontend HTML)..." -ForegroundColor Yellow
npx wrangler pages deploy . --project-name showquiz --commit-dirty=true
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌  Erro no deploy do Pages." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅  Deploy completo!" -ForegroundColor Green
Write-Host "    Admin:  https://quiz.desafiodopingao.com.br/admin" -ForegroundColor Cyan
Write-Host "    Worker: https://showquiz-worker.esdrasjulio.workers.dev" -ForegroundColor Cyan
Write-Host ""
