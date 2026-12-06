import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { PAGES, NOT_FOUND } from './lib/page-meta';
export { SUB_ALIASES } from './lib/content';
export function render(path:string) { return renderToString(createElement(App,{path})); }
