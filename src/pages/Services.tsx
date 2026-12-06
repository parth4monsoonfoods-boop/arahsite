import { Link } from '@/lib/router';
import { PageHero, Eyebrow } from '@/components/ui';
import { Dial } from '@/components/CompassMap';
import { Trail } from '@/components/brand';
import { Deliverables, WhyUs, EngagementOptions, MiniProcess, FaqList, RelatedServices, ServicePageShell, PromisesRow, IncludedList } from '@/components/sections';
import { SERVICES, PILLARS, FAQ_SERVICE, SUB_PAGES, UI, COMPANY, BEARINGS } from '@/lib/content';

export function ServicesOverview() {
  return <ServicePageShell><PageHero eyebrow={UI.services} title={COMPANY.services.title} intro={COMPANY.services.intro} crumbs={[{label:UI.home,to:'/'},{label:UI.services}]} />
    <section className="wrap section">{PILLARS.map(p => <section key={p.name}><div className="flex items-center gap-4"><Dial pillar={p.name} size={54} /><div><Eyebrow heading>{BEARINGS[p.name].label}</Eyebrow><h2 className="mt-3 text-2xl">{p.tagline}</h2></div></div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{SERVICES.filter(s => s.pillar === p.name).map(s => <Link key={s.slug} to={`/services/${s.slug}`} className="pillar"><h3>{s.title}</h3><p className="text-muted">{s.short}</p><span className="text-accent-text">{UI.explore} <span aria-hidden="true">→</span></span></Link>)}</div>
    </section>)}</section></ServicePageShell>;
}
export function ServicePage({slug}: {slug:string}) {
  const s=SERVICES.find(s=>s.slug===slug)!;
  return <ServicePageShell><PageHero eyebrow={s.pillar} pillar={s.pillar} patch title={s.hero} intro={s.description} crumbs={[{label:UI.home,to:'/'},{label:UI.services,to:'/services'},{label:s.title}]} />
    <section className="wrap section"><section><Eyebrow heading>{UI.focus}</Eyebrow><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.subServices.map(sub => <Link key={sub.slug} to={sub.canonicalPath} className="rounded-2xl border border-line/10 bg-surface p-6 hover:border-accent-text"><h3 className="text-xl">{sub.title}</h3><p className="mt-3 text-muted">{sub.blurb}</p><span className="mt-5 block text-accent-text">{UI.explore} <span aria-hidden="true">→</span></span></Link>)}</div></section>
      <Deliverables items={s.subServices.map(sub=>sub.deliverables[0])} /><WhyUs /><MiniProcess /><EngagementOptions /><FaqList items={FAQ_SERVICE} /><RelatedServices currentSlug={s.slug} />
    </section></ServicePageShell>;
}
export function SubServicePage({path}: {path:string}) {
  const {service,sub}=SUB_PAGES.find(p=>p.path===path)!;
  return <ServicePageShell><PageHero eyebrow={sub.title} pillar={service.pillar} patch title={sub.hero} intro={sub.intro} crumbs={[{label:UI.home,to:'/'},{label:UI.services,to:'/services'},{label:service.title,to:`/services/${service.slug}`},{label:sub.title}]} />
    <div className="band"><div className="wrap"><PromisesRow /></div></div>
    <div className="wrap pb-24"><Deliverables items={sub.deliverables} />
      <section className="mt-16"><Eyebrow heading>{UI.forWho}</Eyebrow><IncludedList items={sub.forWho} /></section>
      <section className="mt-16"><Eyebrow heading>{UI.steps}</Eyebrow><div className="mt-8"><Trail steps={sub.steps} /></div></section>
      <EngagementOptions /><FaqList items={sub.faqs} />
      <section className="mt-16"><Eyebrow heading>{UI.relatedSub}</Eyebrow><div className="mt-8 grid gap-4 md:grid-cols-3">{sub.related.map(path=>{const page=SUB_PAGES.find(p=>p.path===path)!; return <Link key={path} to={path} className="rounded-2xl border border-line/10 bg-surface p-6 hover:border-accent-text"><p className="font-mono text-xs uppercase tracking-widest text-accent-text">{page.service.pillar}</p><h3 className="mt-3 text-xl">{page.sub.title}</h3><p className="mt-3 text-muted">{page.sub.blurb}</p></Link>;})}</div></section>
    </div></ServicePageShell>;
}
