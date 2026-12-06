import { useEffect, useRef } from 'react';
import { contours, registerContour, type PointerState } from '@/lib/contours';
import { ORGANIC } from '@/lib/content';

type Variant = 'hero' | 'card' | 'why' | 'cta';
function paths(variant: Variant, time: number, p: PointerState | null, seed: number) {
  if (variant === 'hero') return [contours(250,252,34,27,4,11,.6,1.9,2.7,time,p), contours(250,252,34,27,0,4,.6,1.9,2.7,time,p)];
  if (variant === 'cta') return [contours(1080,70,26,30,0,13,1.4,3.1,.2,time,p,90)];
  if (variant === 'why') return [contours(90,560,40,34,0,14,2.1,.4,1.3,time,null,64,.6) + contours(1180,40,30,30,0,8,4,2.2,.9,time,null,64,.6)];
  const seeds = [[.3,1.1,2],[2.4,.2,3.3],[4.1,2.9,.6]][seed % 3];
  return [contours(150,150,22,18,0,7,...seeds as [number,number,number],time,null,56,.5)];
}

export function Contours({ variant = 'card', seed = 0, className = '' }: { variant?: Variant; seed?: number; className?: string }) {
  const group = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ORGANIC || !group.current) return;
    const el = group.current, svg = el.ownerSVGElement!;
    const target = variant === 'cta' ? svg.parentElement! : svg;
    const p: PointerState = { x: 260, y: 250, tx: 260, ty: 250, s: 0, ts: 0, amp: variant === 'cta' ? 36 : 20, sig2: 2 * (variant === 'cta' ? 95 : 54) ** 2 };
    const draw = (time: number) => {
      if (p.s < 0.02 && p.ts > 0) { p.x = p.tx; p.y = p.ty; }
      p.x += (p.tx - p.x) * .14; p.y += (p.ty - p.y) * .14; p.s += (p.ts - p.s) * (p.ts > p.s ? .1 : .06);
      paths(variant,time,p,seed).forEach((d,i) => el.children[i].setAttribute('d',d));
    };
    const move = (e: Event) => {
      const event = e as PointerEvent;
      if (event.pointerType === 'touch') return;
      // The inverse SVG matrix includes xMidYMid slice crop and letterboxing.
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const q = new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
      if (variant === 'hero' && Math.hypot(q.x - 250, q.y - 240) > 235) {
        p.ts = 0;
        el.removeAttribute('data-hovered');
        return;
      }
      p.tx = q.x;
      p.ty = q.y;
      p.ts = 1;
      el.setAttribute('data-hovered', 'true');
    };
    const leave = () => {
      p.ts = 0;
      el.removeAttribute('data-hovered');
    };
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.(); stop = undefined;
      target.removeEventListener('pointermove',move); target.removeEventListener('pointerleave',leave);
      p.s = 0; p.ts = 0; draw(0);
      if (media.matches) return;
      stop = registerContour(svg,draw);
      if (variant === 'hero' || variant === 'cta') {
        target.addEventListener('pointermove',move); target.addEventListener('pointerleave',leave);
      }
    };
    update(); media.addEventListener('change',update);
    return () => { stop?.(); media.removeEventListener('change',update); target.removeEventListener('pointermove',move); target.removeEventListener('pointerleave',leave); };
  }, [variant,seed]);
  if (!ORGANIC) return null;
  const groupContent = <g ref={group} fill="none" className={`${variant === 'cta' ? 'stroke-on-accent' : 'stroke-accent-text'} ${variant === 'hero' ? 'contours-hero' : ''}`.trim()} aria-hidden="true">
    {paths(variant,0,null,seed).map((d,i) => <path key={i} d={d} strokeWidth={variant === 'hero' ? 1.25 : 1.2} opacity={variant === 'hero' ? (i ? .28 : .16) : variant === 'cta' ? .18 : variant === 'why' ? .09 : .16} />)}
  </g>;
  return variant === 'hero' ? groupContent : <svg className={className} viewBox={variant === 'card' ? '0 0 300 300' : variant === 'why' ? '0 0 1200 600' : '0 0 1200 320'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">{groupContent}</svg>;
}
