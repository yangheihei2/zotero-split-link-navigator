#!/usr/bin/env bash
# 在本地终端运行此脚本，将仓库推送到 GitHub（需已登录 GitHub）
set -euo pipefail

REPO="yangheihei2/zotero-split-link-navigator"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$ROOT"

if ! git rev-parse --verify main >/dev/null 2>&1; then
  echo "Error: no commits on main. Run git commit first."
  exit 1
fi

if command -v gh >/dev/null 2>&1; then
  echo "Using GitHub CLI..."
  gh repo create "$REPO" --public --source=. --remote=origin --push 2>/dev/null \
    || git push -u origin main
else
  echo "GitHub CLI (gh) not found."
  echo ""
  echo "1. Open https://github.com/new"
  echo "   Repository name: zotero-split-link-navigator"
  echo "   Visibility: Public"
  echo "   Do NOT initialize with README (already exists locally)"
  echo ""
  echo "2. Then run:"
  echo "   cd \"$ROOT\""
  echo "   git push -u origin main"
  echo ""
  read -r -p "Press Enter after creating the repo on GitHub..."
  git remote set-url origin "https://github.com/${REPO}.git"
  git push -u origin main
fi

echo ""
echo "Done: https://github.com/${REPO}"
