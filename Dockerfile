# The study and presentation site of the TCC (the catalog's ml-accounting-reconciliation-docs, served at
# docs.artur-rios.tech/ml-accounting-reconciliation): an Astro site with the Starlight theme, in site/, built in a
# pinned Node image and served by static-web-server. It is yggdrasil's templates/site-vite Dockerfile, with the
# differences marked below. The repository has no other image, so this is the `Dockerfile` that yggdrasil's
# stacks/ml-accounting-reconciliation-docs.yml builds by default.
#
# The build arguments are the stack file's (templates/stacks/site.yml), which scripts/deploy.sh feeds:
#   PUBLIC_HOST, PUBLIC_PATH   the address the site is served at. site/astro.config.mjs reads both (Astro's `site`
#                    and `base`), and so does site/scripts/sync-docs.mjs, which writes the base into the links of the
#                    pages it generates. The proxy does not strip the path, so the files are put under it too.
#   GIT_COMMIT, YGG_ENVIRONMENT   the commit and the environment this image is built for; labels only.
#
# Different from the template:
#   1. The site is not the repository's root: its package is site/, and its pages are generated from the documents
#      of docs/ and the figures of data/results/ (site/scripts/sync-docs.mjs), so those are copied in as well. The
#      build context is the repository's root; .dockerignore keeps everything else out (the trained models under
#      data/results are most of the repository's weight).
#   2. The build checks the site: starlight-links-validator fails it on any internal link or anchor that does not
#      resolve, and the generator fails on a document, image or linked file that does not exist. A site that fails
#      is not built into an image, so it is not deployed.
#   3. Not a single-page app: every page is a file, so an address the site does not have is its 404 page.
FROM node:26.15.1-alpine3.24@sha256:dd6f241b9c59c6b93629e3b597f4581a834bce342b9834a68cd6cb264abe113f AS build

# The npm packages on their own, so a change to a page does not install them again.
WORKDIR /repo/site
COPY site/package.json site/package-lock.json ./
RUN npm ci --no-audit --no-fund

WORKDIR /repo
COPY docs/ docs/
COPY data/results/ data/results/
COPY site/ site/

ARG PUBLIC_HOST=
ARG PUBLIC_PATH=
ARG GIT_COMMIT=
ARG YGG_ENVIRONMENT=

# Astro reads PUBLIC_HOST and PUBLIC_PATH from the environment; build arguments are in it during RUN.
WORKDIR /repo/site
RUN npm run build && test -s dist/index.html

FROM joseluisq/static-web-server:2.44.4@sha256:9816c7236b4ff2b591f0866870943efd56887803bf6fd4e7d7195790933b58d9

# Declared again: an argument lives in the stage that declares it.
ARG PUBLIC_PATH=
ARG GIT_COMMIT=
ARG YGG_ENVIRONMENT=

# The server has no shell, so nothing is run here: the build is copied under its path, and /healthz is a file of
# its own at the root. Port 8080, a numeric non-root user.
COPY --from=build /repo/site/dist/ /public${PUBLIC_PATH}/
COPY <<EOF /public/healthz
ok
EOF

# Astro writes 404.html at the site's root (under the path): an address the site does not have is a 404.
ENV SERVER_PORT=8080 \
    SERVER_ROOT=/public \
    SERVER_ERROR_PAGE_404=/public${PUBLIC_PATH}/404.html

LABEL org.opencontainers.image.revision="${GIT_COMMIT}" \
      yggdrasil.built-for="${YGG_ENVIRONMENT}"

USER 65532:65532
EXPOSE 8080
