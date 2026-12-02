#!/bin/sh
# The `site` check: the study site's image (the Dockerfile) can still be produced, which is Astro building every page
# from docs/ and starlight-links-validator finding no broken link or anchor in them. Build only, no push and no run: how
# the image answers is the deploy's. yggdrasil.yml runs it in the pinned docker CLI image (an Alpine one: no bash, hence
# sh) with the CI engine's socket (`docker: true`), from the repository's root. The image has a tag of its own for each
# run and is removed when the script ends, so builds in parallel never share one and none is left behind.
set -eu

# The repository's root, wherever this is run from.
cd "$(dirname "$0")/.."

# A tag of its own for each run: the shell is PID 1 in its container, so the process id alone would not be one.
image="ml-accounting-reconciliation-site-check:$(date +%s)-$(tr -dc a-z0-9 </dev/urandom | head -c 8)"
trap 'docker rmi --force "$image" >/dev/null 2>&1 || true' EXIT

# The address the deploy builds for (the stack's PUBLIC_HOST and PUBLIC_PATH), so the links are checked as served.
docker build --file Dockerfile --tag "$image" \
    --build-arg PUBLIC_HOST=docs.artur-rios.tech --build-arg PUBLIC_PATH=/ml-accounting-reconciliation .
