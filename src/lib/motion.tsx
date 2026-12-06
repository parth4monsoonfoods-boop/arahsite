import { useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

export function useInViewOnce(ref: React.RefObject<HTMLElement>) {
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return inView;
}

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function useCountUp(stat: Stat, active: boolean, duration = 1600) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(stat.value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, stat.value, duration]);

  const formatted = display.toLocaleString('en-US', {
    minimumFractionDigits: stat.decimals ?? 0,
    maximumFractionDigits: stat.decimals ?? 0,
  });
  return `${stat.prefix ?? ''}${formatted}${stat.suffix ?? ''}`;
}

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
} as const;
