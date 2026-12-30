import { renderToString } from 'react-dom/server';
import { MemoryRouter, useRoutes } from 'react-router';
import { router } from './app/router';

async function resolveLazyRoutes(routes) {
  return Promise.all(
    routes.map(async (r) => {
      const next = { ...r };
      if (typeof next.lazy === 'function') {
        const resolved = await next.lazy();
        Object.assign(next, resolved);
        delete next.lazy;
      }
      if (Array.isArray(next.children)) {
        next.children = await resolveLazyRoutes(next.children);
      }
      return next;
    })
  );
}

let cachedRoutes = null;

function AppRoutes({ routes }) {
  return useRoutes(routes);
}

export async function renderRoute(url) {
  if (!cachedRoutes) {
    cachedRoutes = await resolveLazyRoutes(router.routes);
  }
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes routes={cachedRoutes} />
    </MemoryRouter>
  );
}
