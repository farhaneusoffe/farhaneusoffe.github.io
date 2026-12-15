import { renderToString } from 'react-dom/server';
import Layout from './components/Layout.jsx';
import { pages } from './site.js';

const modules = import.meta.glob('./pages/*.jsx', { eager: true });

// Renders one page's body to HTML. The build wraps it in the page shell (scripts/prerender.mjs).
export function render(file) {
  const page = pages.find((p) => p.file === file);
  const Page = modules[`./pages/${page.component}.jsx`].default;
  return renderToString(<Layout><Page /></Layout>);
}

export { pages };
