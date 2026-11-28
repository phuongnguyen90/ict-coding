#!/usr/bin/env bash
# Dựng website: sao chép trang chính và tải trình soạn Scratch (scratch-gui, giấy phép BSD-3) đặt tại /scratch
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
OUT="$ROOT/dist"
SHA="0c070cce72fd070c562bd0211dbb94007526bc71"   # bản dựng gh-pages của scratchfoundation/scratch-gui (29/05/2026)
rm -rf "$OUT" && mkdir -p "$OUT/scratch"
cp "$ROOT/index.html" "$ROOT/core.js" "$ROOT/qrcode.min.js" "$OUT/"
TMP="$(mktemp -d)"
git -C "$TMP" init -q
git -C "$TMP" remote add origin https://github.com/scratchfoundation/scratch-gui.git
git -C "$TMP" fetch -q --depth 1 origin "$SHA"
git -C "$TMP" checkout -q FETCH_HEAD
cp "$TMP/index.html" "$TMP/gui.js" "$TMP/gui.js.LICENSE.txt" "$TMP/extension-worker.js" "$OUT/scratch/"
cp -r "$TMP/chunks" "$TMP/static" "$OUT/scratch/"
# scratch-storage nạp fetch-worker theo đường dẫn gốc /chunks/ nên cần thêm một bản ở gốc website
cp -r "$TMP/chunks" "$OUT/chunks"
curl -fsSL https://raw.githubusercontent.com/scratchfoundation/scratch-gui/develop/LICENSE -o "$OUT/scratch/LICENSE" || echo "Scratch GUI: BSD-3-Clause, https://github.com/scratchfoundation/scratch-gui" > "$OUT/scratch/LICENSE"
rm -rf "$TMP"
du -sh "$OUT"
