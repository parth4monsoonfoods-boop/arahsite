import { useId } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Eyebrow } from '@/components/ui';
import { Trail, CallToAction } from './brand';
import { Link } from '@/lib/router';
import { PROMISES, ENGAGEMENTS, SERVICE_PROCESS, WHY_US, SERVICES, UI } from '@/lib/content';

export function PromisesRow() {
  return <div className="promises">{PROMISES.map((p, i) => <div className="promise" key={p.title}><span className="promise-num font-mono">{String(i + 1).padStart(2, '0')}</span><div><strong>{p.title}</strong><p>{p.blurb}</p></div></div>)}</div>;
}
export function Deliverables({items,title = UI.deliverables}: {items: string[]; title?: string}) {
  return <section className="mt-16"><Eyebrow heading>{title}</Eyebrow><ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((d,i) => <li key={d} className="flex gap-4 rounded-xl border border-line/10 bg-surface p-6"><span className="font-mono text-sm text-accent-text">{String(i+1).padStart(2,'0')}</span><p>{d}</p></li>)}</ol></section>;
}
export function WhyUs() {
  return <section className="mt-16"><Eyebrow heading>{UI.why}</Eyebrow><IncludedList items={WHY_US} /></section>;
}
export function EngagementOptions() {
  return <section className="mt-16"><Eyebrow heading>{UI.engagement}</Eyebrow><div className="mt-8 grid gap-4 md:grid-cols-3">{ENGAGEMENTS.map(e => <article className="rounded-xl border border-line/10 bg-surface p-7" key={e.name}><h3 className="text-xl">{e.name}</h3><p className="mt-3 text-muted">{e.blurb}</p><p className="mt-5 text-sm text-muted">{UI.price}</p></article>)}</div></section>;
}
export function MiniProcess() {
  return <section className="mt-16"><Eyebrow heading>{UI.steps}</Eyebrow><div className="mt-8"><Trail steps={SERVICE_PROCESS} /></div></section>;
}
export function FaqList({items}: {items: readonly {q:string; a:string}[]}) {
  const id = useId();
  return <section className="mt-16"><Eyebrow heading>{UI.faq}</Eyebrow><div className="mt-8 space-y-3">{items.map((f,i) => <details key={f.q} className="faq rounded-xl border border-line/10 bg-surface" name={id}><summary className="cursor-pointer px-6 py-5 font-semibold" aria-controls={`${id}-${i}`}>{f.q}</summary><p id={`${id}-${i}`} className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p></details>)}</div></section>;
}
export function RelatedServices({currentSlug}: {currentSlug:string}) {
  const current = SERVICES.find(s => s.slug === currentSlug)!;
  const others = [...SERVICES.filter(s => s.slug !== currentSlug && s.pillar === current.pillar),...SERVICES.filter(s => s.pillar !== current.pillar)].slice(0,3);
  return <section className="mt-16"><Eyebrow heading>{UI.related}</Eyebrow><div className="mt-8 grid gap-4 md:grid-cols-3">{others.map(s => <Link key={s.slug} to={`/services/${s.slug}`} className="rounded-xl border border-line/10 bg-surface p-6 hover:border-accent-text"><p className="font-mono text-xs uppercase tracking-widest text-accent-text">{s.pillar}</p><h3 className="mt-3 text-xl">{s.title}</h3><p className="mt-3 text-muted">{s.short}</p></Link>)}</div></section>;
}
export function ServicePageShell({children}: {children:React.ReactNode}) {
  return <>{children}<CallToAction /></>;
}
export function IncludedList({items}: {items:readonly string[]}) {
  return <ul className="mt-6 space-y-3">{items.map(i => <li key={i} className="flex items-start gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />{i}</li>)}</ul>;
}
