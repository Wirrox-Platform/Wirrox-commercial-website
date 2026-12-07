import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { AnimatePresence } from 'framer-motion';
import App from './App';
import { pageMetadata } from './lib/site-pages';

export { pagePaths, pageMetadata } from './lib/site-pages';

export function renderPage(path) {
  const { title, description, robots, canonical } = pageMetadata(path);
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={robots} />
    {canonical && <link rel="canonical" href={canonical} />}
  </>);
  // Render the settled state of motion components before a browser can run animations.
  const body = renderToStaticMarkup(<StaticRouter location={path}>
    <AnimatePresence initial={false}><App /></AnimatePresence>
  </StaticRouter>);
  return { head, body };
}
