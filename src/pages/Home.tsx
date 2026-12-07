import { Needle } from '@/components/Wordmark';
import { CompassMap } from '@/components/CompassMap';
import { PillarCards, Trail, CallToAction } from '@/components/brand';
import { PromisesRow } from '@/components/sections';
import { ClientRow, Testimonials } from '@/components/proof';
import { Link } from '@/lib/router';
import { HOME, UI, PROCESS, SHOW_WORK, LEARN, SUB_PAGES } from '@/lib/content';

export function HomePage() {
  return <>
    <section className="wrap hero">
      <div className="hero-copy"><p className="eyebrow font-mono"><Needle className="h-3.5 w-3.5" />{HOME.eyebrow}</p>
        <h1>{HOME.title}</h1>
        <div className="actions"><Link to="/contact" className="btn btn-primary">{UI.book}<span aria-hidden="true">→</span></Link><Link to={SHOW_WORK ? '/work' : '/process'} className="btn btn-secondary">{UI.how}</Link></div>
      </div><div className="hero-map"><CompassMap /></div>
    </section>
    <section className="band" aria-label={UI.promises}><div className="wrap"><PromisesRow /></div></section>
    <ClientRow />
    <section className="wrap section"><div className="section-head"><h2>{HOME.servicesTitle}</h2></div><PillarCards /></section>
    <section className="wrap section"><div className="section-head"><h2>{HOME.processTitle}</h2></div><Trail steps={PROCESS} /></section>
    <section className="wrap section learn-home">
      <div className="section-head">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-text">{UI.learn}</p>
        <h2>{LEARN.title}</h2>
      </div>
      <div className="learn-list">
        {LEARN.featured.map(key => { const page = SUB_PAGES.find(p => p.path === `/services/${key}`); if (!page) return null;
          return <Link key={key} to={page.path} className="learn-item">
            <span className="learn-bullet" aria-hidden="true" />
            <span>
              <strong>{page.sub.title}</strong>
              <em className="font-mono">{page.service.pillar}</em>
            </span>
          </Link>; })}
      </div>
      <Link to="/guides" className="learn-more text-sm font-semibold text-accent-text hover:underline">{UI.browseGuides} <span aria-hidden="true">→</span></Link>
    </section>
    <Testimonials />
    <CallToAction title={HOME.ctaTitle} hideEyebrow />
  </>;
}
