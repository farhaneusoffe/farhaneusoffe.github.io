import { hydrateRoot } from 'react-dom/client';
import Layout from './components/Layout.jsx';
import { pages } from './site.js';

// Each page arrives as finished HTML. This loads only that page's component and makes it interactive.
const modules = import.meta.glob('./pages/*.jsx');
const page = pages.find((p) => p.file === document.body.dataset.page);

if (page) {
  modules[`./pages/${page.component}.jsx`]().then(({ default: Page }) => {
    hydrateRoot(document.getElementById('root'), <Layout><Page /></Layout>);
  });
}
