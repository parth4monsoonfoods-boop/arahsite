import { useCallback } from 'react';
import { navigate } from './navigation';

export function Link({
  to, className, children, onNavigate, ...props
}: { to: string; children: React.ReactNode; onNavigate?: () => void } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to);
      onNavigate?.();
    },
    [to, onNavigate]
  );
  return (
    <a {...props} href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
