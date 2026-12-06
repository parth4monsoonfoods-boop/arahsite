import { Link } from '@/lib/router';
import { PageHero } from '@/components/ui';
import { CallToAction } from '@/components/brand';
import { HOME, LEARN, SERVICES, SUB_PAGES, UI } from '@/lib/content';

// Group all guide pages by their parent service, services ordered by pillar.
export function GuidesPage() {
  const byService = SERVICES.map(s => ({
    service: s,
    guides: SUB_PAGES.filter(p => p.service.slug === s.slug),
  }));
  return <>
    <PageHero eyebrow={UI.learn} title={LEARN.title} intro={LEARN.intro} crumbs={[{ label: UI.home, to: '/' }, { label: UI.learn }]} />
    <div className="wrap pb-24 pt-4">
      {byService.map(({ service, guides }) => guides.length > 0 && <section className="border-t border-line/10 py-10 first:border-t-0" key={service.slug}>
        <p className="font-mono text-xs uppercase tracking-widest text-accent-text">{service.pillar}</p>
        <h2 className="mt-2 text-2xl">{service.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guides.map(({ sub, path }) => <Link key={path} to={path} className="rounded-2xl border border-line/10 bg-surface p-6 transition-colors hover:border-accent-text">
            <h3 className="text-lg">{sub.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{sub.blurb}</p>
            <span className="mt-4 block text-sm font-semibold text-accent-text">{UI.explore} <span aria-hidden="true">→</span></span>
          </Link>)}
        </div>
      </section>)}
    </div>
    <CallToAction title={HOME.ctaTitle} hideEyebrow />
  </>;
}
