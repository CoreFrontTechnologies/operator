export const SITE = {
  name: 'Operator',
  conceptLabel: 'PRODUCT CONCEPT — NOT A LIVE APPLICATION',
  shortConceptLabel: 'PRODUCT CONCEPT',
  brandStatement: 'Supervised work. Human decisions. A record that can be read later.',
  legalOperator: 'Operator is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.',
  address: '8 The Green, STE A, Dover, DE 19901, United States',
  addressClarification: 'This is the company’s registered address, not a visitor office.',
};

export const PLATFORM_AREAS = [
  {
    slug: 'workforce-design',
    href: '/platform/workforce-design/',
    title: 'Workforce design',
    shortDesc: 'Who would be responsible for each kind of work.',
    status: 'Product direction — not a live feature.',
  },
  {
    slug: 'workflow-building',
    href: '/platform/workflow-building/',
    title: 'Workflow building',
    shortDesc: 'Stages and the order a task would move.',
    status: 'Product direction — not a live feature.',
  },
  {
    slug: 'supervised-execution',
    href: '/platform/supervised-execution/',
    title: 'Supervised execution',
    shortDesc: 'Moving a task only as far as a person allows.',
    status: 'Product direction — not a live feature.',
  },
  {
    slug: 'business-memory',
    href: '/platform/business-memory/',
    title: 'Business memory',
    shortDesc: 'Keeping prior decisions and source notes with the workflow.',
    status: 'Product direction — not a live feature.',
  },
  {
    slug: 'approvals-and-human-gates',
    href: '/platform/approvals-and-human-gates/',
    title: 'Approvals and human gates',
    shortDesc: 'The points where a person approves, pauses or rejects.',
    status: 'Product direction — not a live feature.',
  },
  {
    slug: 'measurement',
    href: '/platform/measurement/',
    title: 'Measurement',
    shortDesc: 'Describing how stage, actor and outcome would be counted.',
    status: 'Product direction — not a live feature.',
  },
];

export const ALL_ROUTES = [
  '/',
  '/platform/',
  '/platform/workforce-design/',
  '/platform/workflow-building/',
  '/platform/supervised-execution/',
  '/platform/business-memory/',
  '/platform/approvals-and-human-gates/',
  '/platform/measurement/',
  '/use-cases/',
  '/how-it-is-meant-to-work/',
  '/walkthrough/',
  '/insights/',
  '/insights/supervision-means-a-person-can-pause-or-reject-the-task/',
  '/insights/auditability-is-a-record-someone-can-read-later/',
  '/about/',
  '/faqs/',
  '/contact/',
  '/privacy-and-legal/',
];

const logoSvg = `<svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <rect width="32" height="32" rx="8" fill="#16110D"/>
  <circle cx="9" cy="16" r="2.75" fill="#FAF7F2"/>
  <path d="M12 16H16.5" stroke="#8C9BA8" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="16.5" y="10.5" width="3.5" height="11" rx="1.75" fill="#A85124"/>
  <path d="M20 16H23.25" stroke="#8C9BA8" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="25" cy="16" r="2" stroke="#FAF7F2" stroke-width="1.6"/>
</svg>`;

const norm = (p) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p);

export function renderBreadcrumbs(items) {
  return `<nav aria-label="Breadcrumb" class="mb-6">
    <ol style="display:flex;flex-wrap:wrap;align-items:center;gap:0.375rem;font-size:0.75rem;" class="font-mono text-muted">
      ${items
        .map(
          (item, i) => `
        <li style="display:inline-flex;align-items:center;gap:0.375rem;">
          ${i > 0 ? '<span class="text-subtle" aria-hidden="true">/</span>' : ''}
          ${
            item.href
              ? `<a href="${item.href}" class="hover-terracotta">${item.label}</a>`
              : `<span style="color:var(--ink);font-weight:500;" aria-current="page">${item.label}</span>`
          }
        </li>`
        )
        .join('')}
    </ol>
  </nav>`;
}

export function renderConceptBadge(label = SITE.conceptLabel) {
  return `<div class="concept-badge">
    <span class="dot dot-terracotta" aria-hidden="true"></span>
    <span>${label}</span>
  </div>`;
}

export function renderPlatformDiagram(slug) {
  const diagrams = {
    'workforce-design': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-xs text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Role map (concept)</span><span>Queues</span>
        </div>
        <div class="grid-2" style="gap:0.5rem;">
          <div class="card p-3" style="box-shadow:none;">
            <span class="font-mono text-muted block" style="font-size:10px;">Role A</span>
            <span class="text-xs font-medium">Intake owner</span>
          </div>
          <div class="card p-3" style="box-shadow:none;border-color:rgba(168,81,36,0.45);">
            <span class="font-mono text-terracotta block" style="font-size:10px;">Role B · Gate</span>
            <span class="text-xs font-medium">Named reviewer</span>
          </div>
        </div>
      </div>`,
    'workflow-building': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Stage sequence</span><span>Exit rule</span>
        </div>
        <div class="flex-wrap-gap font-mono" style="gap:0.35rem;font-size:11px;">
          <span class="card" style="padding:0.25rem 0.5rem;box-shadow:none;">Intake</span>
          <span class="text-subtle">→</span>
          <span class="card" style="padding:0.25rem 0.5rem;box-shadow:none;">Prepare</span>
          <span class="text-subtle">→</span>
          <span class="bg-terracotta-soft text-terracotta font-medium" style="padding:0.25rem 0.5rem;border-radius:0.375rem;">Gate</span>
          <span class="text-subtle">→</span>
          <span class="card" style="padding:0.25rem 0.5rem;box-shadow:none;">Stop</span>
        </div>
      </div>`,
    'supervised-execution': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Preparation</span><span>Business action</span>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;font-size:12px;">
          <div class="card" style="flex:1;padding:0.375rem 0.625rem;box-shadow:none;color:var(--ink-muted);">Prepared task</div>
          <div style="padding:0.25rem 0.5rem;border-radius:0.375rem;background:var(--espresso-950);color:#fff;font-family:'IBM Plex Mono',monospace;font-size:10px;">GATE</div>
          <div class="card" style="flex:1;padding:0.375rem 0.625rem;box-shadow:none;border-style:dashed;color:var(--ink-muted);">Permitted action</div>
        </div>
      </div>`,
    'business-memory': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Context note</span><span>Prior decision</span>
        </div>
        <div class="card p-3" style="box-shadow:none;font-size:11px;">
          <div class="flex-between font-mono text-muted" style="font-size:10px;">
            <span>SOURCE: Policy memo</span>
            <span style="color:var(--teal);">Attached</span>
          </div>
          <div class="font-medium mt-1">Decision context preserved with stage</div>
        </div>
      </div>`,
    'approvals-and-human-gates': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Human gate</span><span>Three outcomes</span>
        </div>
        <div class="flex-wrap-gap" style="gap:0.375rem;">
          <span class="status-pill status-approved">Approve</span>
          <span class="status-pill status-paused">Pause</span>
          <span class="status-pill status-rejected">Reject</span>
        </div>
      </div>`,
    'measurement': `
      <div class="card-canvas p-4" aria-hidden="true">
        <div class="flex-between font-mono text-subtle mb-2" style="font-size:10px;text-transform:uppercase;">
          <span>Taxonomy</span><span>Not live metrics</span>
        </div>
        <div class="grid-3" style="gap:0.375rem;text-align:center;font-family:'IBM Plex Mono',monospace;font-size:11px;">
          <div class="card" style="padding:0.375rem;box-shadow:none;">Stage</div>
          <div class="card" style="padding:0.375rem;box-shadow:none;">Actor</div>
          <div class="card" style="padding:0.375rem;box-shadow:none;">Outcome</div>
        </div>
      </div>`,
  };
  return diagrams[slug] || '';
}

export function renderAuditRecordPreview(title, entries) {
  const pillClass = {
    Approved: 'status-approved',
    Paused: 'status-paused',
    Rejected: 'status-rejected',
    Recorded: 'status-recorded',
  };
  return `<div class="panel-dark" style="overflow:hidden;">
    <div style="padding:0.875rem 1.25rem;border-bottom:1px solid rgba(60,50,41,0.7);" class="flex-between">
      <div style="display:flex;align-items:center;gap:0.5rem;">
        <span class="dot dot-teal"></span>
        <span class="font-mono text-xs" style="text-transform:uppercase;letter-spacing:0.06em;color:#fff;">${title}</span>
      </div>
      <span class="font-mono" style="font-size:10px;color:rgba(250,247,242,0.65);">
        Illustrative structure — not stored in a database
      </span>
    </div>
    <div>
      ${entries
        .map(
          (e) => `<div style="padding:1rem 1.25rem;border-top:1px solid rgba(60,50,41,0.5);" class="grid-4">
            <div>
              <span class="font-mono block" style="font-size:10px;text-transform:uppercase;color:rgba(250,247,242,0.55);">Stage</span>
              <span class="text-sm font-medium" style="color:#fff;">${e.stage}</span>
            </div>
            <div>
              <span class="font-mono block" style="font-size:10px;text-transform:uppercase;color:rgba(250,247,242,0.55);">Actor</span>
              <span class="text-sm" style="color:rgba(250,247,242,0.85);">${e.actor}</span>
            </div>
            <div>
              <span class="font-mono block mb-1" style="font-size:10px;text-transform:uppercase;color:rgba(250,247,242,0.55);">Outcome</span>
              <span class="status-pill ${pillClass[e.outcome]}">${e.outcome}</span>
            </div>
            <div>
              <span class="font-mono block" style="font-size:10px;text-transform:uppercase;color:rgba(250,247,242,0.55);">Decision note</span>
              <span class="text-xs" style="color:rgba(250,247,242,0.8);line-height:1.5;">${e.note}</span>
            </div>
          </div>`
        )
        .join('')}
    </div>
  </div>`;
}

export function renderCtaBand(
  headline = 'Describe the workflow before imagining the software.',
  body = 'Tell us the task you have in mind, who would need to pause or reject it, and what a later reader would need to see.'
) {
  return `<section class="bg-architectural-grid" style="border-top:1px solid var(--surface-border);padding:4.5rem 0;">
    <div class="container-narrow" style="text-align:center;">
      <p class="eyebrow mb-3">Product concept · Not a live application</p>
      <h2 class="h2-section" style="font-size:clamp(1.875rem,3.5vw,2.75rem);">${headline}</h2>
      <p class="lead mt-4" style="max-width:40rem;margin-left:auto;margin-right:auto;">${body}</p>
      <div class="mt-6" style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
        <a href="/contact/" class="btn-primary">Discuss a workflow</a>
        <a href="/walkthrough/" class="btn-secondary">See a sample walkthrough</a>
      </div>
    </div>
  </section>`;
}

export function renderLayout({ title, description, currentPath, body }) {
  const fullTitle =
    title === 'Operator'
      ? 'Operator — Supervised work, human decisions, and auditability (Product Concept)'
      : `${title} — Operator (Product Concept)`;
  const active = norm(currentPath);
  const isActive = (href) => {
    const t = norm(href);
    if (t === '/') return active === '/';
    return active === t || active.startsWith(`${t}/`);
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${fullTitle}</title>
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${fullTitle}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE.name}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${fullTitle}" />
  <meta name="twitter:description" content="${description}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="stylesheet" href="/assets/styles.css" />
</head>
<body>
  <a href="#main-content" class="sr-only">Skip to main content</a>

  <div class="global-notice">
    <div class="container global-notice-inner">
      <div style="display:flex;align-items:center;gap:0.625rem;">
        <span class="dot dot-terracotta" aria-hidden="true"></span>
        <span class="font-mono" style="text-transform:uppercase;letter-spacing:0.08em;font-size:11px;font-weight:500;color:#fff;">
          ${SITE.conceptLabel}
        </span>
      </div>
      <p style="color:rgba(250,247,242,0.75);">
        Written product direction only. No feature is available, in beta, or shipping.
      </p>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-bar">
      <div class="brand-group">
        <a href="/" class="brand-link" aria-label="Operator home">
          ${logoSvg}
          <span class="brand-wordmark">${SITE.name}</span>
        </a>
        <span class="concept-pill-sm">${SITE.shortConceptLabel}</span>
      </div>

      <nav class="desktop-nav" aria-label="Main navigation">
        <div class="dropdown" data-dropdown>
          <button
            type="button"
            data-dropdown-trigger
            aria-expanded="false"
            aria-haspopup="true"
            class="nav-link ${isActive('/platform/') ? 'is-active' : ''}"
          >
            <span>Platform</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" data-dropdown-chevron aria-hidden="true">
              <path d="M4.5 6.5L8 10L11.5 6.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div data-dropdown-menu class="dropdown-menu hidden">
            <div class="flex-between" style="padding:0.375rem 0.75rem;margin-bottom:0.25rem;border-bottom:1px solid var(--surface-border);">
              <span class="font-mono text-subtle" style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;">Concept areas</span>
              <span class="font-mono text-terracotta" style="font-size:10px;">Not live</span>
            </div>
            <a href="/platform/" class="dropdown-item ${active === '/platform' ? 'is-active' : ''}">
              <div class="text-sm font-medium">Platform overview</div>
              <div class="text-xs text-muted mt-1">Six areas of one supervised-work concept.</div>
            </a>
            ${PLATFORM_AREAS.map(
              (a) => `<a href="${a.href}" class="dropdown-item ${active === norm(a.href) ? 'is-active' : ''}">
                <div class="text-sm font-medium">${a.title}</div>
                <div class="text-xs text-muted mt-1">${a.shortDesc}</div>
              </a>`
            ).join('')}
          </div>
        </div>

        <a href="/use-cases/" class="nav-link ${isActive('/use-cases/') ? 'is-active' : ''}" ${isActive('/use-cases/') ? 'aria-current="page"' : ''}>Use cases</a>
        <a href="/how-it-is-meant-to-work/" class="nav-link ${isActive('/how-it-is-meant-to-work/') ? 'is-active' : ''}" ${isActive('/how-it-is-meant-to-work/') ? 'aria-current="page"' : ''}>How it is meant to work</a>
        <a href="/walkthrough/" class="nav-link ${isActive('/walkthrough/') ? 'is-active' : ''}" ${isActive('/walkthrough/') ? 'aria-current="page"' : ''}>Walkthrough</a>
        <a href="/insights/" class="nav-link ${isActive('/insights/') ? 'is-active' : ''}" ${isActive('/insights/') ? 'aria-current="page"' : ''}>Insights</a>
        <a href="/about/" class="nav-link ${isActive('/about/') ? 'is-active' : ''}" ${isActive('/about/') ? 'aria-current="page"' : ''}>About</a>
        <a href="/faqs/" class="nav-link ${isActive('/faqs/') ? 'is-active' : ''}" ${isActive('/faqs/') ? 'aria-current="page"' : ''}>FAQs</a>
      </nav>

      <div style="display:flex;align-items:center;gap:0.625rem;flex-shrink:0;">
        <a href="/contact/" class="btn-primary btn-primary-sm">Discuss a workflow</a>
        <button id="mobile-menu-toggle" type="button" class="mobile-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation menu">
          <svg id="menu-icon-open" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5" stroke-linecap="round"/>
          </svg>
          <svg id="menu-icon-close" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" class="hidden" aria-hidden="true">
            <path d="M5 5L15 15M15 5L5 15" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <div id="mobile-menu" class="mobile-drawer hidden">
      <div class="space-y-2">
        <a href="/platform/" class="block p-4" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">Platform overview</a>
        <div style="padding-left:1rem;border-left:1px solid var(--surface-border);margin-left:0.75rem;">
          ${PLATFORM_AREAS.map(
            (a) => `<a href="${a.href}" class="block" style="padding:0.375rem 0.75rem;font-size:0.875rem;color:var(--ink-muted);">${a.title}</a>`
          ).join('')}
        </div>
        <a href="/use-cases/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">Use cases</a>
        <a href="/how-it-is-meant-to-work/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">How it is meant to work</a>
        <a href="/walkthrough/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">Walkthrough</a>
        <a href="/insights/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">Insights</a>
        <a href="/about/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">About</a>
        <a href="/faqs/" class="block" style="padding:0.5rem 0.75rem;font-size:0.875rem;font-weight:500;">FAQs</a>
        <div style="padding-top:0.75rem;border-top:1px solid var(--surface-border);">
          <a href="/contact/" class="btn-primary" style="width:100%;">Discuss a workflow</a>
        </div>
      </div>
    </div>
  </header>

  <main id="main-content" style="flex:1;">
    ${body}
  </main>

  <footer class="site-footer">
    <div class="container" style="padding-top:3.5rem;padding-bottom:3.5rem;">
      <div class="footer-grid">
        <div class="space-y-4">
          <a href="/" class="brand-link">
            ${logoSvg}
            <span class="font-serif" style="font-size:1.5rem;font-weight:500;color:#fff;">${SITE.name}</span>
          </a>
          <p class="text-sm" style="color:rgba(250,247,242,0.85);max-width:20rem;line-height:1.6;">
            ${SITE.brandStatement}
          </p>
          <div style="display:inline-flex;align-items:center;gap:0.5rem;padding:0.375rem 0.75rem;border-radius:9999px;background:var(--espresso-900);border:1px solid var(--espresso-700);font-size:0.75rem;color:rgba(250,247,242,0.9);" class="font-mono">
            <span class="dot dot-terracotta" aria-hidden="true"></span>
            <span>Operator is a product concept, not a live application.</span>
          </div>
        </div>

        <div>
          <h2 class="font-mono text-xs mb-4" style="text-transform:uppercase;letter-spacing:0.08em;color:rgba(250,247,242,0.6);">Platform concept</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/platform/" style="color:rgba(250,247,242,0.82);">Platform overview</a></li>
            ${PLATFORM_AREAS.map(
              (a) => `<li><a href="${a.href}" style="color:rgba(250,247,242,0.82);">${a.title}</a></li>`
            ).join('')}
          </ul>
        </div>

        <div>
          <h2 class="font-mono text-xs mb-4" style="text-transform:uppercase;letter-spacing:0.08em;color:rgba(250,247,242,0.6);">Exploration</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/use-cases/" style="color:rgba(250,247,242,0.82);">Use cases</a></li>
            <li><a href="/how-it-is-meant-to-work/" style="color:rgba(250,247,242,0.82);">How it is meant to work</a></li>
            <li><a href="/walkthrough/" style="color:rgba(250,247,242,0.82);">Sample walkthrough</a></li>
            <li><a href="/insights/" style="color:rgba(250,247,242,0.82);">Insights</a></li>
          </ul>
        </div>

        <div>
          <h2 class="font-mono text-xs mb-4" style="text-transform:uppercase;letter-spacing:0.08em;color:rgba(250,247,242,0.6);">Company &amp; notice</h2>
          <ul class="space-y-2 text-sm mb-6">
            <li><a href="/about/" style="color:rgba(250,247,242,0.82);">About</a></li>
            <li><a href="/faqs/" style="color:rgba(250,247,242,0.82);">FAQs</a></li>
            <li><a href="/contact/" style="color:rgba(250,247,242,0.82);">Contact</a></li>
            <li><a href="/privacy-and-legal/" style="color:rgba(250,247,242,0.82);">Privacy and legal notice</a></li>
          </ul>
          <div class="text-xs space-y-2" style="color:rgba(250,247,242,0.65);border-top:1px solid rgba(60,50,41,0.65);padding-top:1rem;">
            <p>${SITE.legalOperator}</p>
            <p>${SITE.address}</p>
            <p style="color:rgba(250,247,242,0.52);">${SITE.addressClarification}</p>
          </div>
        </div>
      </div>

      <div class="flex-between text-xs mt-8" style="padding-top:1.5rem;border-top:1px solid rgba(60,50,41,0.65);color:rgba(250,247,242,0.6);">
        <p>Product concept documentation only. No feature is available, in beta, or shipping.</p>
        <p class="font-mono">Nxtfluencez LLC · Delaware, US</p>
      </div>
    </div>
  </footer>

  <button id="back-to-top" type="button" class="back-to-top" aria-label="Back to top">
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
      <path d="M8 12.5V3.5M4 7.5L8 3.5L12 7.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>Top</span>
  </button>

  <script src="/assets/app.js"></script>
</body>
</html>`;
}
