import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';

// Minimal browser-global shim so client-oriented hooks (matchMedia, ResizeObserver, etc.)
// never throw during build-time React SSR pre-rendering.
function installBrowserShims(pathname = '/') {
  const noop = () => {};
  const emptyList = [];
  const fakeMatchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: noop,
    removeListener: noop,
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: () => false,
  });

  if (!globalThis.window) {
    globalThis.window = {
      location: { pathname, search: '', hash: '', origin: 'https://buildpropilot.com', href: `https://buildpropilot.com${pathname}` },
      history: { state: null, pushState: noop, replaceState: noop },
      matchMedia: fakeMatchMedia,
      scrollTo: noop,
      addEventListener: noop,
      removeEventListener: noop,
      dispatchEvent: () => false,
      innerWidth: 1280,
      innerHeight: 800,
    };
  }
  if (!globalThis.document) {
    const fakeEl = {
      classList: { toggle: noop, add: noop, remove: noop, contains: () => false },
      style: { setProperty: noop },
      setAttribute: noop,
      querySelectorAll: () => emptyList,
      querySelector: () => null,
      animate: noop,
      focus: noop,
    };
    globalThis.document = {
      title: 'BuildProPilot',
      hidden: false,
      defaultView: globalThis.window,
      location: globalThis.window.location,
      documentElement: fakeEl,
      querySelectorAll: () => emptyList,
      querySelector: () => null,
      addEventListener: noop,
      removeEventListener: noop,
      createElement: () => fakeEl,
    };
  }
  if (!globalThis.localStorage) {
    globalThis.localStorage = {
      getItem: () => null,
      setItem: noop,
      removeItem: noop,
    };
  }
  if (!globalThis.IntersectionObserver) {
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (!globalThis.ResizeObserver) {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
}

const ROUTES = [
  {
    path: '/',
    title: 'Zoning, ADU & Renovation Cost Checks | BuildProPilot',
    description:
      'Check zoning, buildable space, ADU options, inspection risks, and renovation costs for any address. Built by BuildProPilot for homeowners and agents.',
  },
  {
    path: '/pricing',
    title: 'Pricing | BuildProPilot',
    description:
      'Compare BuildProPilot plans for homeowners, solo builders, developers and larger teams.',
  },
  {
    path: '/contact',
    title: 'Contact | BuildProPilot',
    description:
      'Contact BuildProPilot for pricing, team plans, property feasibility reports, or a live demo.',
  },
  {
    path: '/signup',
    title: 'Create your account | BuildProPilot',
    description:
      'Create a free BuildProPilot account to save property feasibility reports, renovation budgets, and buyer shortlists.',
  },
  {
    path: '/about',
    title: 'About BuildProPilot | BuildProPilot',
    description:
      'Learn about BuildProPilot, built for real estate agents, homeowners, and renovation teams.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | BuildProPilot',
    description:
      'Read how BuildProPilot collects, uses, and protects your contact and property enquiry details.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | BuildProPilot',
    description:
      'Read the BuildProPilot Terms of Service and planning-estimate disclosures.',
  },
  {
    path: '/homeowners/project-roadmap',
    title: 'Project roadmap — Homeowners | BuildProPilot',
    description: 'Plan your home remodel milestones, permits, and inspections in one timeline with BuildProPilot.',
  },
  {
    path: '/homeowners/bid-comparison',
    title: 'Compare Contractor Bids Line by Line | BuildProPilot',
    description: 'Compare contractor quotes line by line and catch hidden exclusions with BuildProPilot.',
  },
  {
    path: '/homeowners/permit-tracker',
    title: 'Permit tracker — Homeowners | BuildProPilot',
    description: 'Follow your remodel permit from submission through plan review and issuance with BuildProPilot.',
  },
  {
    path: '/homeowners/payment-schedule',
    title: 'Payment schedule — Homeowners | BuildProPilot',
    description: 'Align contractor draw payments with completed milestones and keep your reserve protected.',
  },
  {
    path: '/homeowners/daily-briefing',
    title: 'Daily briefing — Homeowners | BuildProPilot',
    description: 'Get a morning summary of open tasks, overdue items, and approvals across your home project.',
  },
  {
    path: '/homeowners/daily-logs',
    title: 'Daily logs — Homeowners | BuildProPilot',
    description: 'Follow daily site progress, photos, and next steps on your home renovation.',
  },
  {
    path: '/homeowners/questions-approvals',
    title: 'Questions & approvals — Homeowners | BuildProPilot',
    description: 'Keep contractor RFIs and finish submittals organized before ordering materials.',
  },
  {
    path: '/homeowners/contractor-onboarding',
    title: 'Contractor onboarding — Homeowners | BuildProPilot',
    description: 'Verify contractor business details, licenses, and insurance expiration dates in one place.',
  },
  {
    path: '/homeowners/change-orders',
    title: 'Change orders — Homeowners | BuildProPilot',
    description: 'See how proposed extra work affects your remodel budget and reserve before approving.',
  },
  {
    path: '/agents/address-and-zoning',
    title: 'Zoning & Setback Check by Address | BuildProPilot',
    description: 'Check parcel size, setbacks, lot coverage, and easements for any address before your buyer commits.',
  },
  {
    path: '/agents/build-options',
    title: 'ADU vs Addition vs Garage Conversion Cost | BuildProPilot',
    description: 'Compare an attached home addition, detached backyard ADU, and garage conversion side by side.',
  },
  {
    path: '/agents/property-feasibility',
    title: 'Property Feasibility & ARV Analysis | BuildProPilot',
    description: 'Test asking price and remodel costs against modeled after-repair value before writing an offer.',
  },
  {
    path: '/agents/cost-and-return-analysis',
    title: 'Cost & return analysis — Real estate agents | BuildProPilot',
    description: 'Stress-test deal margins, permits, soft costs, and seller credits against resale value.',
  },
  {
    path: '/agents/property-shortlist',
    title: 'Property shortlist — Real estate agents | BuildProPilot',
    description: 'Organize buyer shortlists with asking price, remodel estimates, and open inspection questions.',
  },
  {
    path: '/agents/document-analysis',
    title: 'Document analysis — Real estate agents | BuildProPilot',
    description: 'Spot missing repair invoices, quote exclusions, and insurance gaps in inspection PDFs.',
  },
  {
    path: '/agents/renovation-estimates',
    title: 'Renovation estimates — Real estate agents | BuildProPilot',
    description: 'Break down materials, labor, and reserve for buyer tours and compare against seller credits.',
  },
  {
    path: '/agents/listing-schedule',
    title: 'Listing schedule — Real estate agents | BuildProPilot',
    description: 'Coordinate pre-listing repairs, staging, photography, and open house milestones on one timeline.',
  },
  {
    path: '/agents/property-reports',
    title: 'Property reports — Real estate agents | BuildProPilot',
    description: 'Share client-ready property feasibility and renovation summaries after every viewing.',
  },
];

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

const PLAN_OFFERS = [
  { '@type': 'Offer', name: 'Homeowner', price: '49.99', priceCurrency: 'USD', url: 'https://buildpropilot.com/pricing/' },
  { '@type': 'Offer', name: 'Lite', price: '149', priceCurrency: 'USD', url: 'https://buildpropilot.com/pricing/' },
  { '@type': 'Offer', name: 'Pro', price: '499', priceCurrency: 'USD', url: 'https://buildpropilot.com/pricing/' },
  { '@type': 'Offer', name: 'Enterprise', price: '1000', priceCurrency: 'USD', url: 'https://buildpropilot.com/pricing/' },
];

function buildJsonLd(route, url) {
  const softwareApp = {
    '@type': 'SoftwareApplication',
    name: 'BuildProPilot',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://buildpropilot.com',
    description:
      'AI platform for homeowners and real estate agents to check zoning, buildable space, renovation costs, contractor bids, and inspection risks.',
    offers: PLAN_OFFERS,
  };

  if (route.path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'BuildProPilot',
          url: 'https://buildpropilot.com',
          logo: 'https://buildpropilot.com/buildpropilot-logo.png',
          email: 'contact@buildpropilot.com',
          sameAs: [
            'https://www.instagram.com/buildpropilot/',
            'https://www.linkedin.com/company/buildpropilot',
            'https://www.facebook.com/profile.php?id=61598207853963',
          ],
        },
        {
          '@type': 'WebSite',
          name: 'BuildProPilot',
          url: 'https://buildpropilot.com',
        },
        softwareApp,
      ],
    };
  }

  if (route.path === '/pricing') {
    return {
      '@context': 'https://schema.org',
      ...softwareApp,
      url,
    };
  }

  const label = route.title.split('|')[0].trim();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: label,
        url,
        description: route.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://buildpropilot.com/' },
          { '@type': 'ListItem', position: 2, name: label, item: url },
        ],
      },
    ],
  };
}

function applyRouteMeta(template, route, bodyHtml, { noindex = false } = {}) {
  const canonicalPath = route.path === '/' ? '/' : `${route.path}/`;
  const url = `https://buildpropilot.com${canonicalPath}`;
  const jsonLd = JSON.stringify(buildJsonLd(route, url), null, 2);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${jsonLd}\n  </script>`
    )
    .replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

  if (noindex) {
    html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n</head>');
  }
  return html;
}

async function run() {
  process.env.VITE_SUPABASE_URL ||= 'https://placeholder.supabase.co';
  process.env.VITE_SUPABASE_ANON_KEY ||= 'placeholder-anon-key';
  installBrowserShims('/');

  const distDir = path.resolve('dist');
  const ssrDir = path.resolve('dist-ssr');
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');

  await viteBuild({
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
    logLevel: 'silent',
  });

  try {
    const { renderRoute } = await import(
      pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
    );

    let renderedCount = 0;
    for (const route of ROUTES) {
      globalThis.window.location.pathname = route.path;
      globalThis.window.location.href = `https://buildpropilot.com${route.path}`;

      let bodyHtml = '';
      try {
        bodyHtml = await renderRoute(route.path);
        renderedCount += 1;
      } catch (err) {
        console.warn(`[prerender] Fallback shell for ${route.path}: ${err.message}`);
      }

      const finalHtml = applyRouteMeta(template, route, bodyHtml);
      const outPath =
        route.path === '/'
          ? path.join(distDir, 'index.html')
          : path.join(distDir, route.path.slice(1), 'index.html');

      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.writeFile(outPath, finalHtml, 'utf8');
    }

    // Generate real 404.html for Cloudflare Pages (disables SPA fallback for unknown URLs)
    const notFoundRoute = {
      path: '/404',
      title: 'Page not found | BuildProPilot',
      description: 'The requested page could not be found on BuildProPilot.',
    };
    let notFoundHtml = '';
    try {
      notFoundHtml = await renderRoute('/404');
    } catch (err) {
      console.warn(`[prerender] Fallback shell for 404.html: ${err.message}`);
    }
    const final404 = applyRouteMeta(template, notFoundRoute, notFoundHtml, { noindex: true });
    await fs.writeFile(path.join(distDir, '404.html'), final404, 'utf8');

    console.log(`[prerender] Pre-rendered ${renderedCount}/${ROUTES.length} routes + 404.html into dist/`);
  } finally {
    await fs.rm(ssrDir, { recursive: true, force: true });
  }
  process.exit(0);
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
