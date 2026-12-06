import { Link } from '@/lib/router';
import { CallToAction } from '@/components/brand';
import { ClientRow, Testimonials } from '@/components/proof';
import { COMPANY, HOME, UI, WORK_PROJECTS, RESULTS } from '@/lib/content';

// Frame the original header logo in each supplied desktop screenshot.
const logoFrames = {
  pupuk: { box: '24 14 204 45', width: 1607, height: 897 },
  hillberry: { box: '82 80 236 65', width: 1822, height: 922 },
  pikcasa: { box: '162 40 148 38', width: 1726, height: 897 },
  myndeco: { box: '20 7 228 50', width: 1024, height: 572 },
};

export function WorkPage() {
  const copy = COMPANY.work;
  return <>
    <header className="wrap pt-12 text-center sm:pt-16">
      <nav aria-label={UI.breadcrumb} className="flex justify-center gap-2 text-sm text-muted">
        <Link to="/">{UI.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{UI.work}</span>
      </nav>
      <h1 className="mt-8">{copy.title}</h1>
      <p className="lead mx-auto mt-4 max-w-2xl">{copy.intro}</p>
    </header>
    <div className="wrap pb-8 pt-10">
      {WORK_PROJECTS.map((project, index) => (
        <article key={project.name} className="grid items-center gap-7 border-t border-line/15 py-10 text-center md:grid-cols-[3fr_2fr] md:gap-12 md:py-16">
          {'mobile' in project ? <a href={project.image} className="work-devices">
            <span className="work-laptop">
              <img src={project.image} alt={project.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            </span>
            <span className={`work-phone phone-${project.mobile.photo}`} aria-hidden="true">
              <svg className="phone-brand" viewBox={logoFrames[project.mobile.photo].box} aria-hidden="true" preserveAspectRatio="xMinYMid meet">
                <image href={project.image} width={logoFrames[project.mobile.photo].width} height={logoFrames[project.mobile.photo].height} />
              </svg>
              <strong>{project.mobile.headline}</strong>
              <span className="phone-action">{project.mobile.action}</span>
              <span className="phone-photo" style={{backgroundImage: `url(${project.image})`}} />
            </span>
          </a> : <a href={project.image} className="block overflow-hidden rounded-2xl border border-line/15 bg-surface">
            <img src={project.image} alt={project.alt}
              className="aspect-video w-full object-contain"
              loading={index === 0 ? 'eager' : 'lazy'} />
          </a>}
          <div className="mx-auto max-w-md">
            <p className="font-mono text-sm text-accent-text">{project.category}</p>
            <h2 className="mt-2 text-3xl">{project.name}</h2>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
            {RESULTS[project.name] && <div className="result-row">
              {RESULTS[project.name].map(r => <div className="result" key={r.metric}>
                <span className="result-metric font-mono">{r.metric}</span>
                <p className="result-text">{r.text}</p>
              </div>)}
            </div>}
          </div>
        </article>
      ))}
    </div>
    <Testimonials />
    <ClientRow />
    <CallToAction title={HOME.ctaTitle} hideEyebrow />
  </>;
}
