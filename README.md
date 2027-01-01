# Soundskip website

This Astro site explains how [Soundskip](https://github.com/soundskip/protocol) finds podcast ad breaks across different downloads. It builds static HTML, with a local [Pagefind](https://pagefind.app/) search index. You don’t need an annotation server or podcast files.

## Run locally

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npm run build
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Edit pages in [src/docs](src/docs) and add new pages to [src/navigation.ts](src/navigation.ts). Each second-level heading appears in the page outline and can link directly from search results.

Development search uses the last build. Run `npm run build` again to index edits. When adding a protocol version, give it a higher `searchWeight` in [src/navigation.ts](src/navigation.ts) than the previous version.

## Keep product content current

When SDK, server, proxy or protocol changes merge, check [app availability](src/docs/apps.md), [privacy](src/docs/privacy.md) and the [v1 guides](src/docs/protocol/v1) against their upstream guides on main. Link to runnable integration instructions, distinguish public source code from invitation-only pilots, and report matching limits alongside coverage. Describe merged capabilities only; an open pull request is not availability. Follow [the brand voice](https://github.com/soundskip/brand/blob/main/BRAND.md#voice), and keep editorial corrections separate from layout or navigation changes.

## Check the production build

```sh
npm run check
npm run build
npx playwright install chromium --only-shell
npm test
```

To check the Cloudflare build without publishing, run `npx wrangler deploy --dry-run`. [Wrangler](wrangler.jsonc) runs `npm run build` and serves only `dist/`. Leave the separate build command blank in Workers Builds to avoid building twice.

Run `npm run preview` to inspect the build. Serve `dist/` at the root of a static host.

## Update the brand kit

The site ships a snapshot of [soundskip/brand at a1c473b](https://github.com/soundskip/brand/tree/a1c473b663b51d1affc0471d2cd97c05169426ce). To update it, replace `public/brand-assets/` with the `art/`, `icons/`, `logos/`, `tokens.css`, `BRAND.md` and `README.md` from one reviewed commit. Update the commit here and in the [brand page links](src/docs/brand.mdx). Keep `public/soundskip.svg` and `public/favicon.svg` in sync for existing links. The build creates the download ZIP locally.

## Credits

The protocol pages summarize the [Soundskip contributors’ specifications](https://github.com/soundskip/protocol) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The specifications define the matching rules. The site bundles [DM Sans](public/fonts/DM-Sans-OFL.txt) and [Fraunces](public/fonts/Fraunces-OFL.txt) under the SIL Open Font License.
