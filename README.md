# Soundskip website

This Astro site explains how [Soundskip](https://github.com/soundskip/protocol) finds podcast ad breaks across different downloads. It builds static HTML, including a local search index. You don’t need an annotation server or podcast files.

## Run locally

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Edit pages in [src/docs](src/docs) and add new pages to [src/navigation.ts](src/navigation.ts). Each second-level heading appears in the page outline and search results.

## Check the production build

```sh
npm run check
npm run build
npx playwright install chromium --only-shell
npm test
```

Run `npm run preview` to inspect the build. Serve `dist/` at the root of a static host.

## Update the brand kit

The site ships a snapshot of [soundskip/brand at 9b15360](https://github.com/soundskip/brand/tree/9b15360ef3bd2240c1cfad6b29d06d771981ac3c). To update it, replace `public/brand-assets/` with the `art/`, `icons/`, `logos/`, `tokens.css`, `BRAND.md` and `README.md` from one reviewed commit. Update the commit here and in the [brand page links](src/docs/brand.mdx). Keep `public/soundskip.svg` and `public/favicon.svg` in sync for existing links. The build creates the download ZIP locally.

## Credits

The protocol pages summarize the [Soundskip contributors’ specifications](https://github.com/soundskip/protocol) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The specifications define the matching rules. The site bundles [DM Sans](public/fonts/DM-Sans-OFL.txt) and [Fraunces](public/fonts/Fraunces-OFL.txt) under the SIL Open Font License.
