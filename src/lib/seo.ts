import { useEffect } from 'react';

import { SITE } from './page-meta';

interface SeoProps {
  title: string;
  description: string;
  schema?: object;
  noindex?: boolean;
  path?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

export function useSeo({ title, description, schema, noindex, path }: SeoProps) {
  useEffect(() => {
    const url = SITE + (path || window.location.pathname.replace(/\/+$/, '') || '/');
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertCanonical(url);

    document.head.querySelector('meta[name="robots"]')?.remove();
    if (noindex) upsertMeta('name', 'robots', 'noindex');

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (schema) {
      const tag = document.createElement('script');
      tag.type = 'application/ld+json';
      tag.id = id;
      tag.textContent = JSON.stringify(schema);
      document.head.appendChild(tag);
    }
  }, [title, description, schema, noindex, path]);
}
