#!/usr/bin/env bash
# Pinned standard-library-only contract verification. This does not substitute
# dependencies or compile the host/Book/Rabbita integration.
set -euo pipefail
SOURCE=$(cd "$(dirname "$0")/.." && pwd)
OUTPUT=${1:-"$(dirname "$SOURCE")/idea-salon-verification"}
case "$OUTPUT" in /*) ;; *) echo 'Output root must be absolute' >&2; exit 2;; esac
mkdir -p "$OUTPUT"
OUTPUT=$(cd "$OUTPUT" && pwd)
case "$OUTPUT/" in "$SOURCE/"*) echo 'Output root must be outside the source tree' >&2; exit 2;; esac
export WORKER_ROOT="$OUTPUT"
source /workspace/scratch/665adc5202cf/.moonsuite-background/build-readiness-20261011T131950/environment.sh
HARNESS="$OUTPUT/contract-harness"
TARGET="$OUTPUT/contract-target"
export SOURCE HARNESS OUTPUT
if ! df -Pk "$OUTPUT" | awk 'END {exit !($4 ~ /^[0-9]+$/ && $4 >= 4194304)}'; then
  echo '4 GiB reserve required' >&2
  exit 1
fi
moon run --target-dir "$OUTPUT/manifest-target" "$SOURCE/scripts/prepare-idea-salon-contract.mbtx"
cd "$HARNESS"
printf '%s\n' "flock $MOON_NATIVE_LOCK moon test --frozen --target native --strip -j 1 --target-dir $TARGET src/collaboration_contract" > "$OUTPUT/commands.log"
flock "$MOON_NATIVE_LOCK" moon test --frozen --target native --strip -j 1 --target-dir "$TARGET" src/collaboration_contract 2>&1 | tee "$OUTPUT/test.log"
printf '%s\n' "moon info --frozen --target native --target-dir $TARGET src/collaboration_contract" >> "$OUTPUT/commands.log"
moon info --frozen --target native --target-dir "$TARGET" src/collaboration_contract 2>&1 | tee "$OUTPUT/info.log"
cmp "$HARNESS/src/collaboration_contract/pkg.generated.mbti" "$SOURCE/src/collaboration_contract/pkg.generated.mbti"
echo 'Generated interface matches the candidate; no source file was changed.'
