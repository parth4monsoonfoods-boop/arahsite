import { Link } from '@/lib/router';
import { BRAND } from '@/lib/content';

export function Needle({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><g transform="rotate(45 12 12)"><path d="M12 0 17.5 12H6.5Z" fill="currentColor" /><path d="M6.5 12H17.5L12 24Z" fill="currentColor" opacity=".4" /></g></svg>;
}

export function Wordmark({ size = 26 }: { size?: number }) {
  return <Link to="/" aria-label={BRAND.name} className="wordmark" style={{ fontSize: size }}>
    {BRAND.name.split('').map((letter, i) => letter === '.'
      ? <Needle key={i} className="needle text-accent-text" />
      : <span key={i} aria-hidden="true" className={i > BRAND.name.indexOf('.') ? 'text-accent-text' : undefined} style={{ transform: `translateY(-${i * 0.03}em)` }}>{letter}</span>)}
  </Link>;
}
