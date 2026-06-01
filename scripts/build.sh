#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT_DIR="$ROOT/build"
XPI="$OUT_DIR/split-link-navigator.xpi"

mkdir -p "$OUT_DIR"
rm -f "$XPI"

cd "$ROOT/addon"
zip -r "$XPI" . -x "*.DS_Store"

echo "Built: $XPI"
