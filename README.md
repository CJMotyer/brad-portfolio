# Brad Motyer — Actor & Singer

Static portfolio built with Next.js.

## Develop

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run lint
npm run build
npm run typecheck
npm run check:static
```

The static site is generated in `out/`. The GitHub Actions workflow at `.github/workflows/deploy-pages.yml` is for optional GitHub Pages deployment; it is separate from Cloudflare Pages.
