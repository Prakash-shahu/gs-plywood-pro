#!/usr/bin/env bash
# Quick deploy script using Vercel CLI. Requires VERCEL_TOKEN env var or logged-in session.
set -euo pipefail
if [ -z "${VERCEL_TOKEN:-}" ]; then
  echo "VERCEL_TOKEN not set. Either run 'vercel login' or set VERCEL_TOKEN and retry."
  exit 1
fi
vercel --prod --confirm --token "$VERCEL_TOKEN"
