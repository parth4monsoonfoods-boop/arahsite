import {readFileSync,existsSync,writeFileSync} from 'node:fs';
import {transform} from 'esbuild';
import assert from 'node:assert/strict';
const {code}=await transform(readFileSync('src/lib/content.ts','utf8'),{loader:'ts',format:'esm'});
const c=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const routes=JSON.parse(readFileSync('reports/routes.json','utf8'));
const paths=new Set(routes.map(p=>p.path));
const titles=new Set(),canonicals=new Set();
let links=0;
for(const p of routes) {
 const html=readFileSync(p.path==='/'?'dist/index.html':`dist${p.path}/index.html`,'utf8');
 const title=html.match(/<title>(.*?)<\/title>/)[1];
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
 assert(!titles.has(title),`Duplicate title: ${title}`);titles.add(title);
 assert(!canonicals.has(canonical),`Duplicate canonical: ${canonical}`);canonicals.add(canonical);
 assert.equal(canonical,`https://arah.one${p.path}`);
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`H1 count: ${p.path}`);
 assert(html.includes('<main'),`Missing static content: ${p.path}`);
 assert(!/href="\/insights(\/|")/.test(html),`Disabled route linked: ${p.path}`);
 if(!c.SHOW_WORK) assert(!/href="\/work(\/|")/.test(html),`Disabled Work route linked: ${p.path}`);
 for(const [,href] of html.matchAll(/href="([^"]+)"/g)) {
  if(!href.startsWith('/')||href.startsWith('//'))continue;
  const target=href.split(/[?#]/)[0];
  assert(paths.has(target)||existsSync(`dist${target}`),`Broken link ${p.path} -> ${target}`);links++;
 }
 const json=JSON.parse(html.match(/<script id="page-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert(json['@graph'].some(n=>n['@type']==='Organization'&&n.slogan===c.BRAND.tagline));
 if(p.path.startsWith('/services/'))assert(json['@graph'].some(n=>n['@type']==='Service'));
 if(p.path.split('/').length===4)assert(json['@graph'].some(n=>n['@type']==='BreadcrumbList'));
 const faqCount=(html.match(/<details[^>]+class="faq/g)||[]).length;
 const faq=json['@graph'].find(n=>n['@type']==='FAQPage');
 assert.equal(faq?.mainEntity.length||0,faqCount,`FAQ mismatch: ${p.path}`);
}
for(const {sub,path} of c.SUB_PAGES) {
 assert(sub.seoTitle.length<60,`Title too long: ${path}`);
 assert(sub.seoDescription.length<155,`Description too long: ${path}`);
 assert.equal(sub.deliverables.length,6,path);assert.equal(sub.forWho.length,3,path);assert.equal(sub.steps.length,4,path);
 assert(sub.faqs.length>=3&&sub.faqs.length<=4,path);
 assert(sub.related.length>=2&&sub.related.length<=3,path);
 sub.related.forEach(r=>assert(c.SUB_PAGES.some(p=>p.path===r),`Broken related: ${r}`));
}
const sitemap=readFileSync('dist/sitemap.xml','utf8');
const sitemapPaths=[...sitemap.matchAll(/<loc>https:\/\/arah.one([^<]*)<\/loc>/g)].map(m=>m[1]);
assert.equal(sitemapPaths.length,routes.filter(p=>!p.noindex).length);
sitemapPaths.forEach(p=>assert(paths.has(p)));
Object.entries(c.SUB_ALIASES).forEach(([alias,target])=>{
 const html=readFileSync(`dist${alias}/index.html`,'utf8');
 assert(html.includes(`rel="canonical" href="https://arah.one${target}"`));
 assert(!sitemapPaths.includes(alias));
});
assert(existsSync('dist/404.html'));
assert.equal(c.SHOW_INSIGHTS,false);
if(c.SHOW_WORK) assert(paths.has('/work'));
const report={passed:true,pages:routes.length,subPages:c.SUB_PAGES.length,sitemapUrls:sitemapPaths.length,internalLinksChecked:links,canonicalAliases:Object.keys(c.SUB_ALIASES).length};
writeFileSync('reports/static-audit.json',JSON.stringify(report,null,2));
console.log(report);
