#!/bin/sh
# Copies the map into the personal page repository next to this folder:
# the runnable site to projects/china-map, the same plus README and tools to source/china-map.
# It does not commit or push.
set -e
cd "$(dirname "$0")/.."
site=../PengyueW.github.io
for dir in projects source; do
  rsync -a --delete --exclude .DS_Store index.html css js data regions "$site/$dir/china-map/"
done
rsync -a --delete --exclude .DS_Store README.md tools "$site/source/china-map/"
git -C "$site" status --short -- source/china-map projects/china-map
