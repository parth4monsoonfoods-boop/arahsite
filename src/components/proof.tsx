import { Quote, Star } from 'lucide-react';
import { CLIENTS, STATS, TESTIMONIALS } from '@/lib/content';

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
  return <section className="wrap client-section" aria-label="Clients we have worked with">
    <div className="client-row">
      {CLIENTS.map(c => <span className="client-logo" key={c.name}>{c.name}</span>)}
    </div>
  </section>;
}

export function Testimonials({ title = 'What clients say' }: { title?: string }) {
  return <section className="wrap section">
    <div className="section-head"><h2>{title}</h2></div>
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
