import { useEffect, useState } from 'react';
const getPath = () => typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/';

export function useRoute() {
  const [path, setPath] = useState(getPath);
  useEffect(() => {
    const onChange = () => setPath(getPath());
    window.addEventListener('popstate', onChange);
    window.addEventListener('arah:navigate', onChange);
    return () => {
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('arah:navigate', onChange);
    };
  }, []);
  return path;
}

export function navigate(to: string) {
  if (to === getPath()) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new Event('arah:navigate'));
}

