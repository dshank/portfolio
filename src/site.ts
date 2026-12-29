const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turns "/work/hg-insights/" into a link that respects the base path. */
export const link = (path: string) => base + path;

export const email = 'dan@danshank.com';
export const linkedin = 'https://www.linkedin.com/in/danielshank';

/** Every project page. The case studies link to each other in this order. */
export const projects = {
  hg: { name: 'HG Insights: Market Intelligence', path: '/work/hg-insights/' },
  invoca: { name: 'Invoca: Signal AI', path: '/work/invoca/' },
  turbopatent: { name: 'TurboPatent: Shell Builder', path: '/work/turbopatent/' },
  agia: { name: 'AGIA MyAccount portal', path: '/work/agia/' },
  cribbage: { name: 'Travel cribbage board', path: '/work/cribbage/' },
  escrow: { name: 'Escrow timeline', path: '/work/escrow/' },
};

/** Interactive prototypes, published from public/prototypes/. */
export const prototypes = {
  invocaExplorer: link('/prototypes/invoca/signal_explorer.html'),
  invocaVerification: link('/prototypes/invoca/verification_widget.html'),
  invocaThreshold: link('/prototypes/invoca/threshold_overview.html'),
  shellBuilder: link('/prototypes/turbopatent/shellbuilder_landing.html'),
  agiaDesktop: link('/prototypes/agia/login.html'),
  agiaMobile: link('/prototypes/agia/phone.html'),
  agiaStyleGuide: link('/prototypes/agia/style_guide.html'),
};
