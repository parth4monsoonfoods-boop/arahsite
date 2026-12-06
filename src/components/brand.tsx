import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Link } from '@/lib/router';
import { PILLARS, SERVICES, UI, type Service } from '@/lib/content';

export function Waypoint({ children }: { children: React.ReactNode }) {
  return <p className="waypoint font-mono">{children}</p>;
}

export function PillarCards() {
  const [active, setActive] = useState<Service | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return <>
    <div className="pillars">{PILLARS.map(p => <article className="pillar" key={p.name}>
      <div className="pillar-top"><span className="font-mono text-accent-text">{p.name}</span></div>
      <h3>{p.tagline}</h3>
      <div className="service-list">{p.slugs.map(slug => {
        const s = SERVICES.find(s => s.slug === slug)!;
        return <button type="button" className="service-trigger" onClick={() => setActive(s)} key={slug}>{s.title}<span aria-hidden="true">→</span></button>;
      })}</div>
    </article>)}</div>
    {active && <div className="service-modal-backdrop" role="presentation" onClick={() => setActive(null)}>
      <div className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-title" onClick={e => e.stopPropagation()}>
        <div className="service-modal-head">
          <span className="font-mono text-xs uppercase tracking-widest text-accent-text">{active.pillar}</span>
          <button type="button" className="service-modal-close" aria-label="Close dialog" onClick={() => setActive(null)}><X size={18} /></button>
        </div>
        <div className="service-modal-media"><img src={`/services/${active.slug}.svg`} alt={active.title} /></div>
        <h3 id="service-modal-title">{active.title}</h3>
        <p className="text-muted leading-relaxed">{active.description}</p>
        <div className="service-modal-actions">
          <Link to={`/services/${active.slug}`} className="btn btn-primary" onClick={() => setActive(null)}>Know more<span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>}
  </>;
}

const STEP_OUTPUTS: Record<string, string> = {
  Plan: 'Goals & scope · Project timeline · Agreed deliverables',
  Build: 'Weekly working previews · Staging link · QA checks',
  Launch: 'Domain & SSL · Analytics setup · Team handover',
  Grow: 'Search & content · Ad campaigns · Lead tracking',
  Optimise: 'Conversion review · Workflow automation · Monthly report',
  Discover: 'Discovery call · Problem mapping · Scope review',
  Propose: 'Written scope · Fixed pricing · Milestone schedule',
  Deliver: 'Visible stages · Weekly updates · Review checkpoints',
  Support: 'Full handover · Training · Optional ongoing care',
};

export function Trail({ steps }: { steps: readonly { name: string; description: string }[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] ?? steps[0];
  const outputs = STEP_OUTPUTS[current.name];

  return <div className="trail-interactive">
    <ol className="steps" style={{ '--step-count': steps.length } as React.CSSProperties}>{steps.map((s, i) => (
      <li className={`step ${i === activeIndex ? 'is-active' : ''}`} key={s.name}>
        <button type="button" className="step-btn" aria-pressed={i === activeIndex} onClick={() => setActiveIndex(i)}>
          <span className="n font-mono">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
        </button>
      </li>
    ))}</ol>
    <div className="step-detail" role="region" aria-live="polite">
      <div className="step-detail-main">
        <span className="font-mono text-xs text-accent-text">{String(activeIndex + 1).padStart(2, '0')} · {current.name}</span>
        <p className="step-detail-desc">{current.description}</p>
        {outputs && <p className="step-detail-outputs font-mono">{outputs}</p>}
      </div>
      <div className="step-detail-nav">
        <button type="button" className="btn btn-secondary btn-sm" disabled={activeIndex === 0} onClick={() => setActiveIndex(i => Math.max(0, i - 1))}>Previous</button>
        {activeIndex < steps.length - 1
          ? <button type="button" className="btn btn-primary btn-sm" onClick={() => setActiveIndex(i => Math.min(steps.length - 1, i + 1))}>Next step<span aria-hidden="true">→</span></button>
          : <Link to="/contact" className="btn btn-primary btn-sm">{UI.start}<span aria-hidden="true">→</span></Link>}
      </div>
    </div>
  </div>;
}

export function CallToAction({ title = UI.cta, blurb, hideEyebrow = false }: { title?: string; blurb?: string; hideEyebrow?: boolean }) {
  return <section className="wrap cta-wrap"><div className="cta">
    <div className="cta-inner"><div className="cta-copy">{!hideEyebrow && <span className="font-mono">{UI.next}</span>}<h2>{title}</h2>{blurb && <p>{blurb}</p>}</div>
      <Link to="/contact" className="btn btn-light">{UI.book}<span aria-hidden="true">→</span></Link>
    </div>
  </div></section>;
}
