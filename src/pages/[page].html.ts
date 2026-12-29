import type { APIRoute } from 'astro';
import { link, projects } from '../site';

// Old addresses that people may have saved, and where each one goes now.
const moved: Record<string, string> = {
  about: '/#about',
  dan_shank_ux_portfolio: '/',
  ...Object.fromEntries(Object.entries(projects).map(([page, { path }]) => [page, path])),
};

export const getStaticPaths = () => Object.keys(moved).map((page) => ({ params: { page } }));

export const GET: APIRoute = ({ params }) => {
  const to = link(moved[params.page!]);
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved. <a href="${to}">Continue to the new page</a>.</p></body></html>`,
    { headers: { 'Content-Type': 'text/html' } },
  );
};
