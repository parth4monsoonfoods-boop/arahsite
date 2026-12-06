import { Needle } from '@/components/Wordmark';
import { CompassMap } from '@/components/CompassMap';
import { PillarCards, Trail, CallToAction } from '@/components/brand';
import { PromisesRow } from '@/components/sections';
import { StatsBand, ClientRow, Testimonials } from '@/components/proof';
import { Link } from '@/lib/router';
import { HOME, UI, PROCESS, WORK_PROJECTS, SHOW_WORK, LEARN, SUB_PAGES } from '@/lib/content';

export function HomePage() {
  return <>
    <section className="wrap hero">
      <div className="hero-copy"><p className="eyebrow font-mono"><Needle className="h-3.5 w-3.5" />{HOME.eyebrow}</p>
        <h1>{HOME.title}</h1><p className="intro">{HOME.intro}</p>
        <div className="actions"><Link to="/contact" className="btn btn-primary">{UI.book}<span aria-hidden="true">→</span></Link><Link to={SHOW_WORK ? '/work' : '/process'} className="btn btn-secondary">{UI.how}</Link></div>
      </div><div className="hero-map"><CompassMap /></div>
    </section>
    <section className="band" aria-label={UI.promises}><div className="wrap"><PromisesRow /></div></section>
    <StatsBand />
    {SHOW_WORK && <section className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="section-head"><h2>{HOME.workTitle}</h2><p className="lead">{HOME.workIntro}</p></div>
        <Link to="/work" className="text-sm font-semibold text-accent-text hover:underline">{UI.work} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="home-work-grid">{WORK_PROJECTS.slice(0, 4).map(project => (
        <Link key={project.name} to="/work" className="home-work-card">
          <div className="home-work-thumb"><img src={project.image} alt={project.alt} loading="lazy" /></div>
          <div className="home-work-meta">
            <span className="font-mono text-xs text-accent-text">{project.category}</span>
            <h3>{project.name}</h3>
            <p className="text-sm text-muted">{project.description}</p>
          </div>
        </Link>
      ))}</div>
    </section>}
    <Testimonials />
    <ClientRow />
    <section className="wrap section"><div className="section-head"><h2>{HOME.servicesTitle}</h2></div><PillarCards /></section>
    <section className="wrap section"><div className="section-head"><h2>{HOME.processTitle}</h2></div><Trail steps={PROCESS} /></section>
    <section className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="section-head"><h2>{LEARN.title}</h2><p className="lead">{LEARN.intro}</p></div>
        <Link to="/guides" className="text-sm font-semibold text-accent-text hover:underline">{UI.browseGuides} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="home-work-grid">
        {LEARN.featured.map(key => { const page = SUB_PAGES.find(p => p.path === `/services/${key}`); if (!page) return null;
          return <Link key={key} to={page.path} className="home-work-card">
            <div className="home-work-meta">
              <span className="font-mono text-xs text-accent-text">{page.service.pillar} · {page.service.title}</span>
              <h3>{page.sub.title}</h3>
              <p className="text-sm text-muted">{page.sub.blurb}</p>
              <span className="mt-2 text-sm font-semibold text-accent-text">{UI.explore} <span aria-hidden="true">→</span></span>
            </div>
          </Link>; })}
      </div>
    </section>
    <CallToAction title={HOME.ctaTitle} hideEyebrow />
  </>;
}
