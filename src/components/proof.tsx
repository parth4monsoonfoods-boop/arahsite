import { Quote, Star } from 'lucide-react';
import { CLIENTS, TESTIMONIALS } from '@/lib/content';
import { Eyebrow, Icon } from '@/components/ui';
export function StatsBand() {
  return <section className="wrap section">
    <div className="stats-grid">
      {STATS.map(s => <div className="stat" key={s.label}>
        <span className="stat-value font-mono">{s.value}</span>
        <span className="stat-label">{s.label}</span>
        <span className="stat-note">{s.note}</span>
      </div>)}
    </div>
  </section>;
}

// Wordmark-style client strip; static while the client list is short.
export function ClientRow() {
  return <section className="band" aria-label="Clients we have worked with">
    <div className="wrap">
      <Eyebrow>Clients we have worked with</Eyebrow>
      <div className="client-row">
        {CLIENTS.map(c => <span className="client-logo" key={c.name}>{c.name}</span>)}
      </div>
    </div>
  </section>;
}

export function Testimonials({ title = 'What clients say' }: { title?: string }) {
  return <section className="wrap section">
    <div className="section-head"><Eyebrow heading>{title}</Eyebrow></div>
    <div className="testimonials">
      {TESTIMONIALS.map(t => <figure className="testimonial" key={t.name}>
        <Quote className="testimonial-quote" aria-hidden="true" />
        <blockquote>{t.quote}</blockquote>
        <figcaption>
          <span className="testimonial-name">{t.name}</span>
          <span className="testimonial-role">{t.role}</span>
        </figcaption>
        <span className="testimonial-stars" aria-label="Rated five out of five">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5" aria-hidden="true" />)}
        </span>
      </figure>)}
    </div>
  </section>;
}
