import { Needle } from '@/components/Wordmark';
import { CompassMap } from '@/components/CompassMap';
import { Trail, CallToAction } from '@/components/brand';
import { ClientRow, Testimonials } from '@/components/proof';
import { Link } from '@/lib/router';
import { HOME, UI, PROCESS, SHOW_WORK, LEARN, SUB_PAGES, PILLARS, SERVICES, CLIENTS } from '@/lib/content';

// Service directory: every service one click away, no pop-ups.
function ServiceDirectory() {
  return <section className="wrap section" aria-label={HOME.servicesTitle}>
    <div className="section-head"><h2>{HOME.servicesTitle}</h2><p className="lead">{HOME.servicesIntro}</p></div>
    <div className="dir-grid">
      {PILLARS.map(p => <div className="dir-col" key={p.name}>
        <p className="dir-pillar font-mono">{p.name}</p>
        <p className="dir-tagline">{p.tagline}</p>
        <ul>
          {p.slugs.map(slug => { const s = SERVICES.find(s => s.slug === slug)!;
            return <li key={slug}><Link to={`/services/${slug}`} className="dir-link">{s.title}<span aria-hidden="true">→</span></Link></li>;
          })}
        </ul>
      </div>)}
    </div>
  </section>;
}

// Why: one team instead of three disconnected suppliers.
function WhySplit() {
  return <section className="band">
    <div className="wrap why-inner">
      <div className="why-copy">
        <h2>{HOME.whyTitle}</h2>
        <p className="lead">{HOME.whyIntro}</p>
      </div>
      <ul className="why-list">
        {HOME.whyRows.map(row => <li className="why-item" key={row.text}>
          <span>{row.text}</span>
          <span className={`why-status font-mono ${row.status === 'Target' ? 'is-target' : ''}`}>{row.status}</span>
        </li>)}
      </ul>
    </div>
  </section>;
}

export function HomePage() {
  return <>
    <section className="wrap hero">
      <div className="hero-copy">
        <p className="eyebrow font-mono"><Needle className="h-3.5 w-3.5" />{HOME.eyebrow}</p>
        <h1>{HOME.title}</h1>
        <div className="actions">
          <Link to="/contact" className="btn btn-primary">{UI.book}<span aria-hidden="true">→</span></Link>
          {SHOW_WORK && <Link to="/work" className="btn btn-secondary">{UI.how}</Link>}
        </div>
        <p className="hero-proof text-sm text-muted">{CLIENTS.slice(0, 3).map(c => c.name).join(' · ')} & others</p>
      </div>
      <div className="hero-map"><CompassMap /></div>
    </section>
    <ClientRow />
    <ServiceDirectory />
    <WhySplit />
    <section className="wrap section"><div className="section-head"><h2>{HOME.processTitle}</h2></div><Trail steps={PROCESS} /></section>
    <section className="wrap section learn-home">
      <div className="section-head"><h2>{LEARN.title}</h2><p className="lead">{LEARN.intro}</p></div>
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
