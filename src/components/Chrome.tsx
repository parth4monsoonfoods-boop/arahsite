import { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { BRAND, UI, PILLARS, SERVICES, BEARINGS, SHOW_WORK, LEARN } from '@/lib/content';
import { Dial } from './CompassMap';
import { Wordmark } from './Wordmark';
import { Link } from '@/lib/router';
import { useRoute } from '@/lib/navigation';

export function ThemeToggle() {
  const [light,setLight] = useState(true);
  useEffect(() => setLight(document.documentElement.classList.contains('light')), []);
  return <button type="button" className="toggle" aria-label={light ? UI.dark : UI.light} onClick={() => {
    document.documentElement.classList.toggle('light',!light); setLight(!light);
    try { localStorage.setItem('theme',light ? 'dark' : 'light'); } catch { /* optional storage */ }
  }}><Sun size={17} className="sun" /><Moon size={17} className="moon" /></button>;
}

export function Header() {
  const path = useRoute();
  const [open,setOpen] = useState(false);
  const [services,setServices] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); setServices(false); },[path]);
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) { setOpen(false); setServices(false); } };
    const escape = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; if (services) { setServices(false); trigger.current?.focus(); } else if (open) { setOpen(false); mobileTrigger.current?.focus(); } };
    document.addEventListener('pointerdown',outside); document.addEventListener('keydown',escape);
    return () => { document.removeEventListener('pointerdown',outside); document.removeEventListener('keydown',escape); };
  },[open,services]);
  return <header ref={header} className="site-header" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) { setServices(false); setOpen(false); } }}><a className="skip-link" href="#main">{UI.skip}</a><div className="wrap nav">
    <Wordmark size={36} /><div className="nav-links">
      <nav className="hidden items-center gap-6 md:flex" aria-label={UI.main}><button ref={trigger} type="button" className="flex items-center gap-1 py-2" aria-expanded={services} aria-controls="services-menu" onClick={() => setServices(!services)}>{UI.services}<ChevronDown size={15} /></button>{SHOW_WORK && <Link to="/work">{UI.work}</Link>}<Link to="/guides">{UI.learn}</Link></nav>
      <ThemeToggle /><Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">{UI.start}<span aria-hidden="true">→</span></Link>
      <button ref={mobileTrigger} type="button" className="toggle md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? UI.closeMenu : UI.openMenu} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
    </div>
    {open && <nav id="mobile-menu" className="mobile-menu flex w-full flex-col gap-5 py-5 md:hidden" aria-label={UI.main}><details><summary className="cursor-pointer py-2 font-semibold">{UI.services}</summary><ServiceMenu mobile /></details>{SHOW_WORK && <Link to="/work">{UI.work}</Link>}<Link to="/guides">{UI.learn}</Link><Link to="/contact">{UI.start}</Link></nav>}
  </div>{services && <div id="services-menu" className="mega-menu hidden md:block"><ServiceMenu /></div>}</header>;
}

function ServiceMenu({mobile=false}: {mobile?:boolean}) {
  const columns = PILLARS.map(p => <div key={p.name} className={mobile ? '' : 'mega-segment'}>
    <div className={mobile ? 'mb-5 flex items-center gap-3' : 'mega-segment-head'}>
      <Dial pillar={p.name} size={mobile ? 40 : 30} />
      <span className="font-mono text-xs uppercase tracking-widest">{BEARINGS[p.name].label}</span>
    </div>
    <div className={mobile ? '' : 'mega-segment-body'}>
      {SERVICES.filter(s=>s.pillar===p.name).map(s=><div key={s.slug} className="mb-4 last:mb-0"><Link to={`/services/${s.slug}`} className="mega-service-link">{s.title}</Link><ul className="mt-1.5 space-y-1">{s.subServices.map(sub=><li key={sub.slug}><Link to={sub.canonicalPath} className="mega-sub-link">{sub.title}</Link></li>)}</ul></div>)}
    </div>
  </div>);
  return <><div className={mobile ? 'space-y-6' : 'grid grid-cols-3 gap-4'}>{columns}</div><div className={mobile ? 'mt-4' : 'mega-menu-foot'}><Link className="text-sm font-semibold text-accent-text hover:underline" to="/services">{UI.allServices} <span aria-hidden="true">→</span></Link></div></>;
}
export function Footer() {
  return <footer className="site-footer"><div className="wrap foot"><div><Wordmark size={23} /><p className="mt-3">© {new Date().getFullYear()} {BRAND.name} · {BRAND.tagline}</p></div><nav aria-label={UI.footer}>{SHOW_WORK && <Link to="/work">{UI.work}</Link>}<Link to="/guides">{UI.learn}</Link><Link to="/contact">{UI.contact}</Link><Link to="/privacy">{UI.privacy}</Link><Link to="/terms">{UI.terms}</Link></nav></div></footer>;
}
