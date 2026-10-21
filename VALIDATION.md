# Validation

Checked against the production build on October 21, 2026.

| Check | Result |
| --- | --- |
| `bun run check` | Passed |
| `bun test` | 4 tests passed, 16 assertions |
| `bun run build` | Passed; homepage, archives, five articles, and five projects prerendered |
| `bun run content:verify` | All 10 detail routes passed; 47 original links and 31 asset references verified |

Local mobile Lighthouse runs against `bun run start --port 3001`:

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 94 | 100 | 100 | 100 |
| Long article | 93 | 100 | 100 | 100 |

Reports are in `artifacts/lighthouse-font-block.report.html` and `artifacts/lighthouse-font-article.report.html`. These runs predate the variable SF Pro change. Lighthouse scores are a local measurement, not a hosting guarantee. The homepage layout shift measured 0.014; the article measured 0.

Browser checks covered 360, 390, 768, 1280, and 1440px layouts; long article content, code, tables, portrait media, and heading navigation; and player seeking, touch-visible controls, volume, captions, reduced-motion/data-saving policy, autoplay rejection, multiple players, and failed-source fallback. The redesigned experiment preview appears on hover, and both article and project arrow navigation were exercised. Image enlargement returns focus to its trigger. Fullscreen behavior depends on browser support and was not confirmed in the in-app browser. Final screenshots are `artifacts/homepage-grizz-desktop.png`, `artifacts/homepage-grizz-sections.png`, `artifacts/homepage-grizz-mobile.png`, and `artifacts/article-grizz-desktop.png`.

The site loads two subsetted variable SF Pro WOFF2 files derived from the user-specified repository: normal (184,584 bytes) and italic (154,420 bytes). Browser inspection previously confirmed the normal font at 500 weight with 15px size, 20px line height, −0.24px letter spacing, and white text. Tanker is self-hosted for landing page section headings; all other headings use SF Pro semibold. The source clone is kept in `vendor/San-Francisco-Pro-Fonts` locally; the full collection is ignored by Git. The repository has no separate web license, and Apple's published terms do not grant general website redistribution rights. Licensing should be resolved before public deployment.
