# ─────────────────────────────────────────────────────────────
#  claude-3d-landings · setup (Windows PowerShell)
#  Uso:  .\scripts\setup.ps1 [-Global]
# ─────────────────────────────────────────────────────────────
param([switch]$Global)
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")

function OK($m)   { Write-Host "  [OK] $m"  -ForegroundColor Green }
function WARN($m) { Write-Host "  [!]  $m"  -ForegroundColor Yellow }
function INFO($m) { Write-Host "  ->   $m"  -ForegroundColor Cyan }

Write-Host "`n  claude-3d-landings - setup`n  --------------------------"

# 1) Node >= 20
try {
  $v = (node -v) -replace 'v',''
  if ([int]($v.Split('.')[0]) -ge 20) { OK "Node v$v" } else { WARN "Node v$v - se recomienda >= 20" }
} catch { WARN "Node no encontrado -> https://nodejs.org"; exit 1 }

# 2) Claude Code CLI
if (Get-Command claude -ErrorAction SilentlyContinue) { OK "Claude Code CLI detectado" }
else { WARN "Claude Code CLI no encontrado. Instalalo con:"; INFO "npm install -g @anthropic-ai/claude-code" }

# 3) Skills y agentes (por defecto no hace falta: se detectan al abrir Claude Code en este repo)
if ($Global) {
  Write-Host "`n  Instalando skills/agentes globales en ~\.claude ..."
  $skillsDst = Join-Path $HOME ".claude\skills"; $agentsDst = Join-Path $HOME ".claude\agents"
  New-Item -ItemType Directory -Force -Path $skillsDst, $agentsDst | Out-Null
  Get-ChildItem ".claude\skills" -Directory | ForEach-Object {
    $dst = Join-Path $skillsDst $_.Name
    if (Test-Path $dst) { WARN "skill '$($_.Name)' ya existe - se omite" }
    else { Copy-Item $_.FullName $dst -Recurse; OK "skill '$($_.Name)' instalada" }
  }
  Get-ChildItem ".claude\agents" -Filter *.md | ForEach-Object {
    $dst = Join-Path $agentsDst $_.Name
    if (Test-Path $dst) { WARN "agente '$($_.Name)' ya existe - se omite" }
    else { Copy-Item $_.FullName $dst; OK "agente '$($_.Name)' instalado" }
  }
} else {
  OK "Skills/agentes del repo activos por proyecto (usa -Global para instalarlos en ~\.claude)"
}

# 4) Dependencias del template
Write-Host "`n  Instalando dependencias del template ..."
Push-Location template; npm install --no-audit --no-fund; Pop-Location
OK "template listo"

Write-Host "`n  Todo listo. Siguientes pasos:"
INFO "claude                        # abre Claude Code aqui y pide tu landing"
INFO "cd template; npm run dev      # para ver el template demo"
Write-Host ""
