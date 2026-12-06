import { useId } from 'react';
import { Contours } from './Contours';
import { BEARINGS, HOME, type Service } from '@/lib/content';

export function Dial({ pillar, size = 40 }: { pillar: Service['pillar']; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="34" className="fill-surface stroke-fg/20" strokeWidth="2.5" /><g transform={`rotate(${BEARINGS[pillar].rotation} 38 38)`}><path d="M38 12 48 44 38 37 28 44Z" className="fill-accent-text" /></g></svg>;
}

export function CompassMap() {
  const glow = useId();
  const fadeMask = useId();
  const fadeGrad = useId();
  const ticks = Array.from({length:24},(_,i) => {
    const a = i * 15 * Math.PI / 180, r = i % 6 === 0 ? 184 : 192;
    return `M${230+200*Math.sin(a)} ${240-200*Math.cos(a)}L${230+r*Math.sin(a)} ${240-r*Math.cos(a)}`;
  }).join('');
  return <svg className="compass-map" viewBox="0 0 550 480" role="group" aria-label={HOME.mapLabel}>
    <defs>
      <filter id={glow} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
      <radialGradient id={fadeGrad} gradientUnits="userSpaceOnUse" cx="250" cy="240" r="240">
        <stop offset="56%" stopColor="white" stopOpacity="1" />
        <stop offset="84%" stopColor="white" stopOpacity="0.42" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id={fadeMask}>
        <rect x="-20" y="-20" width="590" height="520" fill={`url(#${fadeGrad})`} />
      </mask>
    </defs>
    <g mask={`url(#${fadeMask})`}><Contours variant="hero" /></g>
    <circle cx="230" cy="240" r="200" fill="none" className="stroke-fg/20" strokeWidth="1.5" />
    <path d={ticks} className="stroke-fg/40" strokeWidth="1.5" strokeLinecap="round" />
    {(['Build','Grow','Automate'] as const).map((pillar,i) => {
      const y = [46,74,100][i];
      const head = `M230 ${y} 240 ${y+24} 230 ${y+18} 220 ${y+24}Z`;
      return <g key={pillar} className="compass-arrow" tabIndex={0} role="img" aria-label={BEARINGS[pillar].accessible}>
        <g transform={`rotate(${i*45} 230 240)`}>
          <path className="glow stroke-accent-text" d={`M230 240V${y+12}`} fill="none" strokeWidth="10" strokeLinecap="round" filter={`url(#${glow})`} pathLength="100" />
          <path className="glow-head fill-accent-text" d={head} filter={`url(#${glow})`} />
          <path className="shaft stroke-accent-text" d={`M230 240V${y+18}`} strokeWidth="2" opacity={1-i*.22} />
          <path className="head fill-accent-text" d={head} opacity={1-i*.22} />
          <path d={`M230 236V${y-6}`} stroke="transparent" strokeWidth="34" pointerEvents="stroke" />
        </g>
        <text className={`label font-mono ${i === 0 ? 'fill-accent-text' : i === 1 ? 'fill-fg' : 'fill-muted'}`} x={[230,382,442][i]} y={[24,84,234][i]} textAnchor={i === 0 ? 'middle' : 'start'} fontSize="14.5" letterSpacing="2">{BEARINGS[pillar].mapLabel}</text>
        {i === 2 && <text className="label fill-muted font-mono" x="442" y="256" fontSize="14.5" letterSpacing="2">{BEARINGS[pillar].degrees}</text>}
      </g>;
    })}
    <circle cx="230" cy="240" r="6" className="fill-fg" />
  </svg>;
}
