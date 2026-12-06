import { PageHero, Eyebrow } from '@/components/ui';
import { Trail, CallToAction } from '@/components/brand';
import { PromisesRow } from '@/components/sections';
import { StatsBand, ClientRow, Testimonials } from '@/components/proof';
import { PROCESS, COMPANY, UI } from '@/lib/content';
export function ProcessPage() {
  return <><PageHero eyebrow={UI.process} title={COMPANY.process.title} intro={COMPANY.process.intro} crumbs={[{label:UI.home,to:'/'},{label:UI.process}]} /><section className="wrap section"><h2 className="sr-only">{UI.steps}</h2><Trail steps={PROCESS} /></section><CallToAction title={COMPANY.process.cta} /></>;
}
export function AboutPage() {
  return <><PageHero eyebrow={UI.about} title={COMPANY.about.title} intro={COMPANY.about.intro} crumbs={[{label:UI.home,to:'/'},{label:UI.about}]} /><StatsBand /><section className="wrap section"><div className="grid gap-12 lg:grid-cols-2"><div><Eyebrow>{COMPANY.about.why}</Eyebrow>{COMPANY.about.paragraphs.map(p=><p className="mt-6 leading-relaxed text-muted" key={p}>{p}</p>)}</div><div><Eyebrow>{COMPANY.about.promises}</Eyebrow><div className="about-promises"><PromisesRow /></div></div></div></section><Testimonials /><ClientRow /><CallToAction title={COMPANY.about.cta} /></>;
}
