// True static prerender: each route contains its rendered React content and SEO.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { build } from 'esbuild';
const output = resolve('node_modules/.cache/arah-prerender.mjs');
await build({entryPoints:['src/entry-server.ts'],outfile:output,bundle:true,platform:'node',format:'esm',packages:'external',jsx:'automatic',alias:{'@':resolve('src')},define:{'import.meta.env':'{}'},logLevel:'warning'});
const {render,PAGES,NOT_FOUND,SUB_ALIASES} = await import(pathToFileURL(output).href);
const SITE='https://arah.one';
const template=readFileSync('dist/index.html','utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function html(p) {
 let h=template.replace(/<title>.*?<\/title>/,`<title>${esc(p.title)}</title>`);
 for(const [tag,key,value] of [['name','description',p.description],['property','og:title',p.title],['property','og:description',p.description],['property','og:url',SITE+p.path]]) {
  h=h.replace(new RegExp(`(<meta ${tag}="${key}" content=")[^"]*"`),(_,prefix)=>prefix+esc(value)+'"');
 }
 h=h.replace(/(<link rel="canonical" href=")[^"]*"/,(_,prefix)=>prefix+SITE+p.path+'"');
 h=h.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,'');
 const schema=JSON.stringify(p.schema).replace(/</g,'\\u003c');
 h=h.replace('</head>',`${p.noindex?'<meta name="robots" content="noindex" />':''}<script id="page-jsonld" type="application/ld+json">${schema}</script></head>`);
 return h.replace('<div id="root"></div>',()=>`<div id="root" data-prerender-path="${p.path}">${render(p.path)}</div>`);
}
for(const p of PAGES) {
 const dir=p.path==='/'?'dist':`dist${p.path}`;mkdirSync(dir,{recursive:true});writeFileSync(`${dir}/index.html`,html(p));
}
writeFileSync('dist/404.html',html(NOT_FOUND));
mkdirSync('dist/404',{recursive:true});writeFileSync('dist/404/index.html',html(NOT_FOUND));
for(const [alias,target] of Object.entries(SUB_ALIASES)) {
 const p=PAGES.find(p=>p.path===target), dir=`dist${alias}`;mkdirSync(dir,{recursive:true});
 writeFileSync(`${dir}/index.html`,html(p).replace('</head>',`<meta http-equiv="refresh" content="0;url=${target}" /></head>`));
}
// Hosts supporting this convention send a permanent redirect before the fallback.
writeFileSync('dist/_redirects',Object.entries(SUB_ALIASES).map(([a,b])=>`${a} ${b} 301`).join('\n')+'\n');
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+PAGES.filter(p=>!p.noindex).map(p=>`  <url><loc>${SITE}${p.path}</loc></url>`).join('\n')+'\n</urlset>\n');
mkdirSync('reports',{recursive:true});
writeFileSync('reports/routes.json',JSON.stringify(PAGES.map(({path,title,description,noindex})=>({path,title,description,noindex})),null,2));
rmSync(output);
console.log(`Prerendered ${PAGES.length} complete pages, 2 canonical redirects, 404 and sitemap.`);
