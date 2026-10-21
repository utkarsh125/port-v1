# Utkarsh Pandey — portfolio

A minimal portfolio built with Next.js App Router, TypeScript, CSS Modules, and local MDX. The homepage follows grizz.fyi's white, narrow-column composition; articles and project pages use its black reading layout. The content and media are Utkarsh's.

## Run locally

Requires Bun 1.4.3+ and Node.js 20.9+.

```sh
bun install --frozen-lockfile
bun dev
```

Open http://localhost:3000. All packages are resolved in `bun.lock`; no npm or pnpm lockfiles are required.

```sh
bun run check       # regenerate the content index, then TypeScript
bun test            # media policy, seeking, and provider validation
bun run build       # generate and prerender production pages
bun run start       # serve the production build
bun run content:verify # verify against a running local preview
```

`PREVIEW_URL` can point content verification at another local port. On restricted Windows runners, Bun may need permission to access its temporary/cache directories; this is an execution environment issue, not an application requirement.

## Publish an article

Create `content/blogs/my-post.mdx`. Metadata is a JSON object exported at the beginning of the file (double-quoted keys, no trailing commas). Slugs are the public URLs and should remain stable.

```mdx
export const metadata = {
  "title": "A new note",
  "slug": "my-post",
  "description": "A short description for search and social previews.",
  "date": "2026-10-21",
  "draft": false
};

An opening paragraph.

## How it works

Write ordinary Markdown here. Heading anchors are generated automatically.

<Figure src="/media/my-diagram.webp" alt="What the diagram explains" width={1600} height={900} caption="An optional caption." />
```

Reading time is calculated when omitted. Optional `cover` sets the social preview image; include a `Figure` in the body if it should also appear in the article. Drafts are excluded from routes, lists, sitemap, and RSS. Explicit `<h2 id="existing-anchor">Heading</h2>` preserves old incoming links. Use explicit IDs when headings need durable anchors. The existing migrated articles retain their original IDs.

The content index is generated at dev startup, on `check`, and before production builds. Restart `bun dev` after adding a file or changing metadata/headings; ordinary body edits hot-reload.

Projects live in `content/projects/` with the same format, plus optional `kind` (`web` or `cli`), `live`, `source`, `featuredOrder`, `technologies`, `video`, and `poster`. All published projects appear under homepage experiments, using each poster for the hover preview. Existing projects retain their URLs.

## Media components

All components are available in MDX without imports:

```mdx
<Video src="/videos/demo.mp4" webm="/videos/demo.webm" poster="/media/demo.webp" title="Project demonstration" width={1920} height={1080} mode="standard" caption="A short walkthrough." tracks={[{src: "/media/demo-en.vtt", label: "English", language: "en"}]} />

<VideoEmbed provider="youtube" id="YOUR_11CHAR_ID" title="Project walkthrough" poster="/media/demo.webp" />

<VideoEmbed provider="vimeo" id="123456789" title="Project walkthrough" poster="/media/demo.webp" />

<DemoEmbed src="https://your-demo.example" title="Interactive demo" height={440} />
```

- `Video`: `standard` is user-initiated with audio controls; `preview` is muted, looping, and only autoplays when visible and allowed by motion/data preferences. Manual pauses are respected. Direct HTTPS CDN URLs are supported. `webm`, captions, and subtitle tracks are optional.
- `VideoEmbed`: a local poster is shown until clicked. YouTube uses its privacy-enhanced embed domain; Vimeo uses its do-not-track option. Provider controls are retained. Replace the illustrative IDs with your own real IDs.
- `Figure`: responsive optimized images, optional caption, and a keyboard-accessible enlargement dialog. Article media stays within the 540px reading column.
- `DemoEmbed`: a lazy iframe with a sandbox and a direct link. Demos requiring same-origin storage or other permissions should be hosted separately and their sandbox requirements reviewed deliberately.

Original videos are retained in `public/videos/`; the homepage uses a 14-second, silent, compressed Omnidoc excerpt. The full recording is on its project page. Use the original aspect ratio and generate a poster for each new recording. Native video controls are the no-JavaScript fallback.

## Content provenance and migration

All five articles and five projects were migrated from the public site. The migration preserves article text, outbound references, heading IDs, project descriptions, technology lists, and live/source links. Existing article images have local WebP copies; original image assets are also retained.

`content/migration-report.json` records the source inventory. `scripts/fetch-source.mjs`, `scripts/migrate.mjs`, and `scripts/posters.mjs` reproduce the original import; **do not rerun migration after editing content**, because it overwrites the migrated MDX files. Poster generation requires FFmpeg/FFprobe. These scripts are not part of normal builds.

`content:verify` checks every content route, title, canonical, heading anchor, local media reference, feeds, and 404 behavior. When `.cache/source/` is present, it additionally compares published article text and links against the saved originals. Source HTML is intentionally excluded from Git.

## Design and deployment

Design tokens are in `app/globals.css`, layouts in `components/Site.module.css`, and player/image styles in `components/Media.module.css`. The site self-hosts subsetted variable SF Pro and SF Pro Italic through `next/font/local` for body text and non-homepage headings. Tanker is used for section headings on the landing page. The global body weight is 500 and page headings use SF Pro semibold. The full SF Pro source repository was cloned into `vendor/San-Francisco-Pro-Fonts` and pinned to commit `8bfea09aa6f1139479f80358b2e1e5c6dc991a58`; it is excluded from the application repository to avoid adding the entire font collection. The generated WOFF2 files are in `assets/fonts/sf-pro/` and are included in the build.

To regenerate the web assets from the source clone, run `uv run --with fonttools --with brotli python scripts/build-fonts.py`. If the clone is absent, run `git clone --depth 1 https://github.com/sahibjotsaggu/San-Francisco-Pro-Fonts.git vendor/San-Francisco-Pro-Fonts` first. The third-party repository provides no separate license and says its files were obtained from Apple. [Apple's published San Francisco license](https://developer.apple.com/fonts/) does not grant general website redistribution rights; verify your rights before publicly deploying these font files.

All public content routes are prerendered. A standard Next.js host or Node server can run this build; image optimization uses Next.js's image handler. This is not a static `out/` export. No database, CMS, secrets, or account setup are needed.

Production canonical URLs remain `https://www.utkarshpandey.in`; change `lib/site.ts` only when moving the domain. Hosting and DNS were not changed. The `/dev/media` fixture page is development-only and returns 404 in production.

## Validation

See `VALIDATION.md` for results and known verification limits. Generated Lighthouse HTML/JSON reports and screenshots are stored locally under `artifacts/` (ignored by Git).
