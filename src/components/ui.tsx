import { useEffect, useRef } from 'react';
import { Compass, TrendingUp, Bot, Monitor, Smartphone, Code2, Search, PenTool, Share2, PhoneCall, KeyRound, CalendarClock, FileCheck, Users, Repeat, CheckCircle2, ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { Link } from '@/lib/router';
import { Waypoint } from './brand';
import { Dial } from './CompassMap';
import { BEARINGS, UI, type Service } from '@/lib/content';

// Content is visible in prerendered HTML and when motion is reduced.
export function Reveal({children,className}: {children:React.ReactNode; delay?:number; className?:string}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !ref.current) return;
    const el=ref.current;
    const observer = new IntersectionObserver(entries => { if(entries[0].isIntersecting) { el.classList.add('revealed'); observer.disconnect(); } });
    observer.observe(el); return () => observer.disconnect();
  },[]);
  return <div ref={ref} className={className}>{children}</div>;
}
export function Eyebrow({children,heading=false}: {children:React.ReactNode;heading?:boolean}) { return heading ? <h2 className="waypoint font-mono">{children}</h2> : <Waypoint>{children}</Waypoint>; }
export function PageHero({eyebrow,title,intro,crumbs,pillar}: {eyebrow:string; title:string; intro?:string; crumbs:{label:string;to?:string}[]; pillar?:Service['pillar']; patch?:boolean}) {
  return <section className="page-hero"><div className="wrap relative">
    <nav aria-label={UI.breadcrumb} className="mb-10 flex flex-wrap gap-2 text-sm text-muted">{crumbs.map((c,i) => <span key={i} className="flex gap-2">{i>0 && <span aria-hidden="true">/</span>}{c.to ? <Link to={c.to} className="hover:text-accent-text">{c.label}</Link> : <span aria-current="page">{c.label}</span>}</span>)}</nav>
    <div className="mb-5 flex items-center gap-4">{pillar && <Dial pillar={pillar} size={54} />}<Eyebrow>{pillar ? BEARINGS[pillar].label : eyebrow}</Eyebrow></div>
    <h1>{title}</h1>{intro && <p className="lead mt-6">{intro}</p>}
  </div></section>;
}
export { CallToAction as CtaBanner } from './brand';
export function Icon({name,className}: {name:string;className?:string}) {
  const icons = {Compass,TrendingUp,Bot,Monitor,Smartphone,Code2,Search,PenTool,Share2,PhoneCall,KeyRound,CalendarClock,FileCheck,Users,Repeat,CheckCircle2,ChevronDown,Mail,MessageCircle};
  const Cmp=icons[name as keyof typeof icons]; return Cmp ? <Cmp className={className} aria-hidden="true" /> : null;
}
