# danshank.com

Dan Shank's portfolio, built with [Astro](https://astro.build).

## Work on it

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # write the finished site to dist/
```

## Where things are

- `src/pages/index.astro`: home page
- `src/pages/work/`: one file per project
- `src/layouts/Case.astro`: the top and bottom that every project page shares
- `src/pages/[page].html.ts`: forwards old addresses such as `/hg.html`
- `src/assets/`: images, resized automatically when the site is built
- `src/styles/global.css`: colors, type and layout
- `src/site.ts`: contact details, the list of projects, and links to the prototypes
- `public/`: files served as they are, including the resume
- `public/prototypes/`: the AGIA, Invoca and TurboPatent prototypes, exported from Axure. `shared/` holds their fonts and the link back to the case study

## Publishing

Every push to `master` builds and publishes the site to https://danshank.com with GitHub Pages. The domain is
set in this repository's Settings > Pages, and its DNS is managed at IONOS.
