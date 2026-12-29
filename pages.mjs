// Public files also work at the root of a domain. GitHub Pages uses a subpath.
import { cp, readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const site = fileURLToPath(new URL('./public', import.meta.url));
const out = fileURLToPath(new URL('./.pages', import.meta.url));
const base = '/personal-website';
await cp(site,out,{recursive:true,force:true});
for (const path of await readdir(site,{recursive:true})) {
  if (!path.endsWith('.html') || path === 'guitar-interval-wheel.html') continue;
  const original = await readFile(join(site,path),'utf8');
  const html = original.replace(/(\s(?:href|src|data-href|data-path)=")\/(?!\/)/g, '$1'+base+'/');
  for (const [,url] of html.matchAll(/\s(?:href|src|data-href)="(\/[^"#?]*)/g)) {
    if (!url.startsWith(base+'/')) throw Error('Bad base URL: '+url);
    const file = decodeURIComponent(url.slice(base.length+1)) + (url.endsWith('/')?'index.html':'');
    if (!(await stat(join(site,file))).isFile()) throw Error('Missing '+url);
  }
  await writeFile(join(out,path),html);
}
await writeFile(join(out,'.nojekyll'),'');
