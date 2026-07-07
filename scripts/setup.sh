#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  claude-3d-landings · setup
#  Valida requisitos, instala deps del template y (opcional)
#  instala las skills/agentes globalmente en ~/.claude
#  Uso:  bash scripts/setup.sh [--global]
# ─────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/.."

GLOBAL=false
[ "${1:-}" = "--global" ] && GLOBAL=true

ok()   { printf "  \033[32m✔\033[0m %s\n" "$1"; }
warn() { printf "  \033[33m▲\033[0m %s\n" "$1"; }
info() { printf "  \033[36m→\033[0m %s\n" "$1"; }

echo ""
echo "  claude-3d-landings · setup"
echo "  ──────────────────────────"

# 1) Node ≥ 20
if command -v node >/dev/null 2>&1; then
  NODE_MAJOR=$(node -v | sed 's/v\([0-9]*\).*/\1/')
  if [ "$NODE_MAJOR" -ge 20 ]; then ok "Node $(node -v)"; else warn "Node $(node -v) — se recomienda ≥ 20"; fi
else
  warn "Node no encontrado → https://nodejs.org"; exit 1
fi

# 2) Claude Code CLI
if command -v claude >/dev/null 2>&1; then
  ok "Claude Code CLI detectado"
else
  warn "Claude Code CLI no encontrado. Instálalo con:"
  info "npm install -g @anthropic-ai/claude-code"
fi

# 3) Skills y agentes
#    Por defecto NO hace falta instalar nada: Claude Code los detecta
#    automáticamente al abrirse dentro de este repo (.claude/).
if [ "$GLOBAL" = true ]; then
  echo ""
  echo "  Instalando skills/agentes globales en ~/.claude ..."
  mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
  for d in .claude/skills/*/; do
    name=$(basename "$d")
    if [ -d "$HOME/.claude/skills/$name" ]; then
      warn "skill '$name' ya existe — se omite (borra ~/.claude/skills/$name para reinstalar)"
    else
      cp -r "$d" "$HOME/.claude/skills/$name" && ok "skill '$name' instalada"
    fi
  done
  for f in .claude/agents/*.md; do
    name=$(basename "$f")
    if [ -f "$HOME/.claude/agents/$name" ]; then
      warn "agente '$name' ya existe — se omite"
    else
      cp "$f" "$HOME/.claude/agents/$name" && ok "agente '$name' instalado"
    fi
  done
else
  ok "Skills/agentes del repo activos por proyecto (usa --global para instalarlos en ~/.claude)"
fi

# 4) Dependencias del template
echo ""
echo "  Instalando dependencias del template ..."
( cd template && npm install --no-audit --no-fund )
ok "template listo"

echo ""
echo "  Todo listo. Siguientes pasos:"
info "claude                  # abre Claude Code aquí y pide tu landing"
info "cd template && npm run dev   # para ver el template demo"
echo ""
