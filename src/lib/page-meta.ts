import { BRAND, SITE_META, UI, COMPANY, SERVICES, SUB_PAGES, FAQ_HOME, FAQ_SERVICE, SHOW_WORK, LEARN } from './content';
export const SITE = 'https://arah.one';
export const ORGANIZATION = {
  '@type': 'Organization', '@id': `${SITE}/#organization`, name: BRAND.name,
  url: SITE, logo: `${SITE}/apple-touch-icon.png`, slogan: BRAND.tagline,
  areaServed: { '@type': 'Country', name: 'Malaysia' },
};
type Faq = readonly {q:string;a:string}[];
export function faqSchema(items: Faq) { return { '@type':'FAQPage', mainEntity:items.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}})) }; }
function serviceSchema(name:string, description:string, path:string) { return { '@type':'Service', name, description, url:SITE+path, provider:{'@id':ORGANIZATION['@id']}, areaServed:{'@type':'Country',name:'Malaysia'} }; }
function breadcrumbSchema(crumbs: {name:string;path:string}[]) { return {'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:SITE+c.path}))}; }
export interface PageMeta { path:string; title:string; description:string; noindex?:boolean; schema:object }
function page(path:string,title:string,description:string,nodes:object[]=[],noindex=false):PageMeta {
  return {path,title,description,noindex,schema:{'@context':'https://schema.org','@graph':[ORGANIZATION,...nodes]}};
}
export const PAGES: PageMeta[] = [
  page('/',SITE_META.title,SITE_META.description),
  page('/guides',`${UI.learn} | ${BRAND.name}`,LEARN.intro),
  page('/services',`${UI.services} | ${BRAND.name}`,SITE_META.services),
  ...(SHOW_WORK ? [page('/work',`${UI.work} | ${BRAND.name}`,SITE_META.work,[],true)] : []),
  page('/process',`${UI.process} | ${BRAND.name}`,SITE_META.process),
  page('/about',`${UI.about} | ${BRAND.name}`,SITE_META.about),
  page('/contact',`${UI.contact} | ${BRAND.name}`,SITE_META.contact,[faqSchema(FAQ_HOME)]),
  ...SERVICES.map(s=>page(`/services/${s.slug}`,`${s.title} | ${BRAND.name}`,s.short,[serviceSchema(s.title,s.short,`/services/${s.slug}`),faqSchema(FAQ_SERVICE)])),
  ...SUB_PAGES.map(({service,sub,path})=>page(path,sub.seoTitle,sub.seoDescription,[serviceSchema(sub.title,sub.blurb,path),breadcrumbSchema([{name:UI.home,path:'/'},{name:UI.services,path:'/services'},{name:service.title,path:`/services/${service.slug}`},{name:sub.title,path}]),faqSchema(sub.faqs)])),
  page('/privacy',`${COMPANY.legal.privacy} | ${BRAND.name}`,SITE_META.privacy,[],true),
  page('/terms',`${COMPANY.legal.terms} | ${BRAND.name}`,SITE_META.terms,[],true),
];
export const NOT_FOUND = page('/404',`${COMPANY.notFound.title} | ${BRAND.name}`,SITE_META.notFound,[],true);
export const getPageMeta = (path:string) => PAGES.find(p=>p.path===path) || NOT_FOUND;
