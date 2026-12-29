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
- `src/site.ts`: contact details, the list of projects, and links to prototypes that are still on Axure Cloud
- `public/`: files served as they are, including the resume

## Publishing

Every push to `master` builds and publishes the site with GitHub Pages. Until danshank.com points here,
search engines are told not to list it.

The other files in the top folder (`index.html`, `hg.html`, `files/`, `images/` and so on) are the old Axure
export. They are not part of the new site.
