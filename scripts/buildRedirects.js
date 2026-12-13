import fs from 'fs';

const redirs = [
  {page: "ceristreams",  dest: "itg/streams"},
  {page: "ceristreams2", dest: "itg/streams2"},
  {page: "mixes",        dest: "itg/mixes"},
  {page: "gfx",          dest: "graphics"},
];

export const buildRedirects = () => {
  redirs.forEach(redir => {
    const outstr = `import { redirect } from '@sveltejs/kit'; export function load() { redirect(308, '/${redir.dest}') }`;
    fs.mkdirSync(`src/routes/${redir.page}`, { recursive: true });
    fs.writeFileSync(`src/routes/${redir.page}/+page.server.js`, outstr);
  })
};