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

/** Prototypes still hosted on Axure Cloud. Change these to link() once the copies are published here. */
export const prototypes = {
  invocaExplorer: 'https://6qvze2.axshare.com/signal_explorer.html',
  invocaVerification: 'https://6qvze2.axshare.com/verification_widget.html',
  invocaThreshold: 'https://6qvze2.axshare.com/#id=8v3822&p=threshold_overview&c=1',
  shellBuilder: 'https://edems0.axshare.com/shellbuilder_landing.html',
  agiaDesktop: 'https://m6gvy5.axshare.com/#id=ydin4v&p=login',
  agiaMobile: 'https://m6gvy5.axshare.com/#id=l15pk2&p=phone&c=1',
  agiaStyleGuide: 'https://m6gvy5.axshare.com/#id=4z3d6y&p=style_guide&c=1',
};
