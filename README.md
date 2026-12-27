# sleptonium.github.io

Public site, built with [Docusaurus](https://docusaurus.io/) and deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## ⚠️ `docs/` and `blog/` are generated

Do not edit markdown under `docs/` or `blog/` — it is overwritten. The source
of truth is the private vault at `/Volumes/code/vault`, where notes are
published only if their frontmatter says `publish: true`:

```sh
cd /Volumes/code/vault
bin/publish.py --check     # scan, report, write nothing
bin/publish.py             # write into this repo
```

Then review `git diff` here and commit. Generated files carry a
`GENERATED FROM THE VAULT` banner and are tracked in `.generated-manifest.json`.

Hand-maintained in this repo: `docs/*/index.md`, `docs/*/_category_.json`,
`blog/authors.yml`, `blog/tags.yml`, `src/`, `static/`, and the config.

## Local development

```sh
npm install
npm start      # dev server with hot reload
npm run build  # production build
npm run serve  # serve the production build
```
