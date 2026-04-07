# Maintainers Guide

This document contains technical and operational details for contributors and maintainers.

## Local development

Prerequisites:

- Node.js 20+
- npm 10+

Install dependencies:

```bash
npm install
```

Run local validation:

```bash
npm run validate
```

Build distributable package:

```bash
npm run build
```

Build output:

- dist/libresign-eurooffice-plugin.tar.gz

## Repository layout (technical)

- config.json: ONLYOFFICE plugin manifest
- index.html: plugin UI and runtime logic
- plugins.js: vendored ONLYOFFICE plugin SDK bridge
- resources/: icons and static assets
- scripts/: validation and packaging scripts

## plugins.js provenance and update policy

- `plugins.js` is a vendored SDK artifact from ONLYOFFICE/EuroOffice plugin runtime.
- Upstream generation happens in sdkjs (for example `common/plugins/make.py`) via Closure Compiler and template injection.
- There is no official standalone package flow for this project context, so the generated artifact is versioned in this repository.
- This copy can intentionally differ from the latest CDN version if a compatibility snapshot is pinned.

Refresh from official CDN snapshot:

```bash
npm run sync:sdk
npm run validate
```

Before upgrading `plugins.js`, test compatibility with target EuroOffice/ONLYOFFICE runtime versions.

## Release process

- Create a tag like `v1.2.3`.
- GitHub Actions validates and builds the release package.
- Workflow attaches `dist/libresign-eurooffice-plugin.tar.gz` to the GitHub Release.

## CI workflows

- `.github/workflows/ci.yml`: validation and package artifact for push/PR.
- `.github/workflows/release.yml`: build and publish assets on version tags.
