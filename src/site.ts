const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turns "/work/hg-insights/" into a link that respects the base path. */
export const link = (path: string) => base + path;

export const email = 'dan@danshank.com';
export const linkedin = 'https://www.linkedin.com/in/danielshank';

/** Case studies that still live on the old site. Change these to link() as each page is rebuilt. */
export const oldSite = {
  invoca: 'https://danshank.com/invoca.html',
  agia: 'https://danshank.com/agia.html',
  turbopatent: 'https://danshank.com/turbopatent.html',
  escrow: 'https://danshank.com/escrow.html',
  cribbage: 'https://danshank.com/cribbage.html',
};
