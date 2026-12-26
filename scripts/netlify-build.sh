#!/bin/sh
# Two Netlify sites build this repository and share netlify.toml.
# Netlify sets SITE_NAME: build what belongs to the current site into netlify-dist.
set -eu

case "${SITE_NAME:-}" in
  so-css)
    pnpm docs:build
    output=docs/.vitepress/dist
    ;;
  demo-so-css)
    pnpm demo:build
    output=examples/demo/dist
    ;;
  *)
    # Failing keeps the version already online.
    echo "Unknown Netlify site: '${SITE_NAME:-}'" >&2
    exit 1
    ;;
esac

rm -rf netlify-dist
cp -R "$output" netlify-dist
