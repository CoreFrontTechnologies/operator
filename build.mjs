import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_ROUTES,
  PLATFORM_AREAS,
  SITE,
  renderAuditRecordPreview,
  renderBreadcrumbs,
  renderConceptBadge,
  renderCtaBand,
  renderLayout,
} from './build-shared.mjs';
import { PLATFORM_PAGES, renderPlatformPage } from './build-platform.mjs';
import { renderHomePage, renderPlatformOverviewPage } from './build-other.mjs';

const ROOT = process.cwd();

function writePage(route, { title, description, body }) {
  const html = renderLayout({ title, description, currentPath: route, body });
  const rel = route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html');
  const fullPath = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
}

// 1. Home
writePage('/', {
  title: 'Operator',
  description: 'A product direction for work a person can pause or reject. Operator is a written software concept for supervised workflows, human approval gates, and readable decision records.',
  body: renderHomePage(),
});

// 2. Platform overview
writePage('/platform/', {
  title: 'Platform',
  description: 'Six areas of the Operator supervised-work concept. Each area describes a product direction; none is a live feature.',
  body: renderPlatformOverviewPage(),
});

// 3-8. Six Platform Pages
for (const page of PLATFORM_PAGES) {
  writePage(page.route, {
    title: page.title,
    description: page.description,
    body: renderPlatformPage(page.data),
  });
}

// 9. Use cases
writePage('/use-cases/', {
  title: 'Use cases',
  description: 'Intended situations the Operator supervised-work concept is designed for. Not evidence of actual deployments.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Use cases' }])}
      ${renderConceptBadge('CONCEPTUAL SITUATIONS — NOT LIVE DEPLOYMENTS')}
      <h1 class="h1-page">Use cases</h1>
      <p class="lead" style="max-width:42rem;">
        These are situations the offer is designed for. They are not a claim that Operator has already completed a project in each one.
      </p>
    </div>
  </section>

  <section class="section bg-surface">
    <div class="container space-y-8">
      <div class="card-canvas p-8 grid-12" style="align-items:center;">
        <div class="col-5 space-y-3">
          <span class="eyebrow">01 · Conceptual use case</span>
          <h2 class="h2-section">Internal approvals</h2>
          <p class="text-base text-muted" style="line-height:1.65;">
            A request that should pass two people before anything changes. The walkthrough on this site is this use case, told as a sample, not as a deployment.
          </p>
          <a href="/walkthrough/" class="text-sm font-medium text-terracotta block mt-2">Read the sample walkthrough →</a>
        </div>
        <div class="col-7">
          <div class="card p-5 space-y-3">
            <div class="flex-between font-mono text-subtle" style="font-size:11px;">
              <span>PROPOSED TWO-GATE APPROVAL</span><span>Conceptual diagram</span>
            </div>
            <div class="grid-4" style="gap:0.625rem;">
              <div class="card-canvas p-3"><span class="font-mono text-subtle" style="font-size:10px;">Step 1</span><p class="text-xs font-medium mt-1">Request</p></div>
              <div class="panel-dark p-3" style="border-color:var(--terracotta);"><span class="font-mono" style="font-size:10px;color:var(--terracotta-border);">Gate 1</span><p class="text-xs font-medium mt-1" style="color:#fff;">First reviewer</p></div>
              <div class="panel-dark p-3" style="border-color:rgba(168,81,36,0.65);"><span class="font-mono" style="font-size:10px;color:var(--terracotta-border);">Gate 2</span><p class="text-xs font-medium mt-1" style="color:#fff;">Second reviewer</p></div>
              <div class="card-canvas p-3" style="border-color:rgba(46,140,131,0.45);"><span class="font-mono" style="font-size:10px;color:var(--teal);">Record</span><p class="text-xs font-medium mt-1">Audit entry</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card-canvas p-8 grid-12" style="align-items:center;">
        <div class="col-5 space-y-3">
          <span class="eyebrow">02 · Conceptual use case</span>
          <h2 class="h2-section">Drafts a person must release</h2>
          <p class="text-base text-muted" style="line-height:1.65;">
            Preparation can be assembled in the concept. The release stays at a human gate. Nothing here sends a draft.
          </p>
        </div>
        <div class="col-7">
          <div class="card p-5 space-y-3">
            <div class="flex-between font-mono text-subtle" style="font-size:11px;">
              <span>PREPARATION VS FINAL RELEASE</span><span>Conceptual diagram</span>
            </div>
            <div class="grid-3" style="gap:0.75rem;">
              <div class="card-canvas p-4"><span class="font-mono text-subtle" style="font-size:10px;">Preparation</span><p class="text-xs font-medium mt-1">Draft assembled</p><p class="text-xs text-muted mt-1">Not permission to send</p></div>
              <div class="panel-dark p-4" style="border-color:var(--terracotta);text-align:center;"><span class="font-mono" style="font-size:10px;color:var(--terracotta-border);text-transform:uppercase;">Human gate</span><p class="text-xs font-medium mt-1" style="color:#fff;">Release authority</p></div>
              <div class="card-canvas p-4" style="border-style:dashed;"><span class="font-mono text-subtle" style="font-size:10px;">After approval</span><p class="text-xs font-medium mt-1">Permitted release</p><p class="text-xs text-muted mt-1">Recorded in trail</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card-canvas p-8 grid-12" style="align-items:center;">
        <div class="col-5 space-y-3">
          <span class="eyebrow">03 · Conceptual use case</span>
          <h2 class="h2-section">Handoffs that can be paused</h2>
          <p class="text-base text-muted" style="line-height:1.65;">
            Work moving between teams, with a named person who can hold it. The concept describes the hold. It does not host the handoff.
          </p>
        </div>
        <div class="col-7">
          <div class="card p-5 space-y-3">
            <div class="flex-between font-mono text-subtle" style="font-size:11px;">
              <span>CONCEPTUAL HANDOFF WITH PAUSE STATE</span><span>Conceptual diagram</span>
            </div>
            <div class="grid-3" style="gap:0.75rem;">
              <div class="card-canvas p-4"><span class="font-mono text-subtle" style="font-size:10px;">Team A</span><p class="text-xs font-medium mt-1">Prepares handoff</p></div>
              <div class="p-4" style="border-radius:0.75rem;background:rgba(213,163,78,0.15);border:1px solid rgba(213,163,78,0.5);"><span class="font-mono" style="font-size:10px;color:var(--pause);text-transform:uppercase;font-weight:500;">Paused at gate</span><p class="text-xs font-medium mt-1">Held by named person</p></div>
              <div class="card-canvas p-4" style="border-style:dashed;"><span class="font-mono text-subtle" style="font-size:10px;">Team B</span><p class="text-xs font-medium mt-1">Waits until resumed</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card-canvas p-8 space-y-6">
        <div style="max-width:42rem;" class="space-y-3">
          <span class="eyebrow">04 · Conceptual use case</span>
          <h2 class="h2-section">Decisions that need a later audit</h2>
          <p class="text-base text-muted" style="line-height:1.65;">
            A reviewer months later would need the path, not a recollection. The concept says what that record would contain. This site does not store one.
          </p>
        </div>
        ${renderAuditRecordPreview('Conceptual decision record', [
          { stage: 'First human gate', actor: 'Named operations reviewer', outcome: 'Paused', note: 'Held pending clarification of source reference.' },
          { stage: 'First human gate', actor: 'Named operations reviewer', outcome: 'Approved', note: 'Context verified; permitted to advance to second gate.' },
          { stage: 'Second human gate', actor: 'Named finance approver', outcome: 'Rejected', note: 'Business action stopped; rejection preserved in record.' },
        ])}
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 10. How it is meant to work
writePage('/how-it-is-meant-to-work/', {
  title: 'How it is meant to work',
  description: 'Four principles behind the Operator product direction: naming the workflow, placing human gates, defining pause and reject, and describing the audit trail.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'How it is meant to work' }])}
      ${renderConceptBadge('PRODUCT DIRECTION — NOT A LIVE SYSTEM')}
      <h1 class="h1-page">How it is meant to work</h1>
      <p class="lead" style="max-width:46rem;">
        The concept would define stages, name the people who may approve, and record pause or reject. A business action would not proceed on its own. These pages describe that direction. They do not provide it.
      </p>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container space-y-10">
      <div class="panel-dark p-8">
        <div class="flex-between mb-8" style="padding-bottom:1.25rem;border-bottom:1px solid rgba(60,50,41,0.7);">
          <span class="font-mono text-xs" style="text-transform:uppercase;color:var(--terracotta-border);">Four-stage conceptual method</span>
          <span class="font-mono text-xs" style="color:rgba(250,247,242,0.65);">Conceptual illustration — not a live workflow engine</span>
        </div>
        <div class="grid-4">
          ${[
            { n: '01', tag: 'Task definition', t: 'Name the workflow', b: 'The concept starts with one task a company repeats, written as a sentence a reviewer would recognize.' },
            { n: '02', tag: 'Authority boundary', t: 'Place the human gates', b: 'Stages that only prepare the task are separated from stages where a person approves, pauses or rejects.' },
            { n: '03', tag: 'Explicit outcomes', t: 'Say what pause and reject do', b: 'Pause holds the task at that person. Reject stops the business action and still leaves a record.' },
            { n: '04', tag: 'Readable record', t: 'Describe the audit trail', b: 'The record would show the stage, the person and the outcome. Describing it on this site does not create it.' },
          ]
            .map(
              (s) => `<div class="p-6" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid var(--espresso-700);">
                <div class="flex-between mb-3">
                  <span class="font-mono text-xs" style="color:var(--terracotta-border);">${s.n}</span>
                  <span class="font-mono" style="font-size:10px;padding:0.125rem 0.5rem;border-radius:9999px;background:var(--espresso-800);border:1px solid var(--espresso-700);color:rgba(250,247,242,0.75);">${s.tag}</span>
                </div>
                <h2 class="h3-card" style="color:#fff;">${s.t}</h2>
                <p class="text-sm mt-3" style="color:rgba(250,247,242,0.8);line-height:1.6;">${s.b}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="grid-3">
        <div class="card-canvas p-6">
          <h3 class="h3-card">A person can stop the task</h3>
          <p class="text-sm text-muted mt-3" style="line-height:1.65;">Approve, pause, and reject are different acts. Silence is not a yes.</p>
        </div>
        <div class="card-canvas p-6">
          <h3 class="h3-card">Preparation is not the action</h3>
          <p class="text-sm text-muted mt-3" style="line-height:1.65;">Context can be assembled in the concept. The business action waits for a human gate.</p>
        </div>
        <div class="card-canvas p-6">
          <h3 class="h3-card">A direction is not a feature</h3>
          <p class="text-sm text-muted mt-3" style="line-height:1.65;">Every area on this site is a product direction. Not a live product.</p>
        </div>
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 11. Sample workflow walkthrough
const sampleFigures = [
  ['Stages in the walkthrough', '5', 'Submit, Prepare, first human gate, second human gate, Record.'],
  ['Human approval gates', '2', 'The only stages where a person approves, pauses or rejects.'],
  ['Stages that are not gates', '3', 'Submit, Prepare and Record.'],
  ['Places a person can pause or reject', '2', 'Both human gates.'],
  ['Audit trail', 'Described', 'The Record stage would store the path. This page does not store a real trail.'],
  ['Success rate', 'Not stated', 'The walkthrough does not claim one.'],
];

writePage('/walkthrough/', {
  title: 'Sample workflow walkthrough',
  description: 'Fictional internal approval walkthrough: one task, five stages, two human gates, and a described audit record. Illustrative scenario, not a live product.',
  body: `
  <div class="bg-terracotta-soft" style="border-left:0;border-right:0;">
    <div class="container flex-between" style="padding-top:0.75rem;padding-bottom:0.75rem;">
      <p class="font-mono text-xs text-terracotta font-medium" style="text-transform:uppercase;letter-spacing:0.06em;">
        ILLUSTRATIVE SCENARIO — NOT A REAL CLIENT ENGAGEMENT OR REPORTED RESULT
      </p>
      <p class="text-xs text-muted">Fictional internal approval · Static conceptual illustration</p>
    </div>
  </div>

  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Sample workflow walkthrough' }])}
      <h1 class="h1-page">Sample workflow walkthrough</h1>
      <p class="lead" style="max-width:46rem;">
        Fictional internal approval, not a deployment. The walkthrough follows one fictional task through a path Operator might describe. It is not a customer workflow, not a pilot, and not a result. Not a live product. No Operator application source was used, because none is in this website repository.
      </p>
    </div>
  </section>

  <section class="section bg-surface">
    <div class="container space-y-8">
      <div class="grid-2">
        <div class="card-canvas p-6">
          <p class="eyebrow mb-2">Challenge</p>
          <p class="text-base" style="line-height:1.65;">
            The fictional team approves a routine internal request in mail. A later reader cannot see who paused it, who rejected an earlier version, or whether a second person ever looked. They want the path written down before anyone talks about software.
          </p>
        </div>
        <div class="card-canvas p-6">
          <p class="eyebrow mb-2">Strategy</p>
          <p class="text-base" style="line-height:1.65;">
            Show one task moving from intake to a record, and show the two places a person can pause or reject it. Keep every business action on the far side of a human gate. End in an audit trail that stores the path. Do not execute the task.
          </p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card p-6">
          <h2 class="h3-card mb-4">Starting assumptions</h2>
          <ul class="space-y-2 text-sm text-muted">
            ${[
              'The walkthrough has five stages.',
              'Two stages are human approval gates.',
              'The other stages move or record the task.',
              'A gate can approve, pause or reject.',
              'A timer cannot approve.',
              'Rejecting at the first gate does not open the second gate.',
              'No system outside the story is connected.',
              'The walkthrough does not claim an integration.',
            ]
              .map((a, i) => `<li><span class="font-mono text-xs text-subtle">0${i + 1}</span> &nbsp;${a}</li>`)
              .join('')}
          </ul>
        </div>
        <div class="card p-6">
          <h2 class="h3-card mb-4">Scope and deliverables</h2>
          <ul class="space-y-2 text-sm text-muted">
            <li>• Five stages in a single fictional path.</li>
            <li>• Two human approval gates.</li>
            <li>• Pause and reject at each gate.</li>
            <li>• An audit trail described for the path.</li>
            <li>• No claim of execution beyond the page.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Five-stage diagram -->
  <section class="section bg-dark-grid" style="color:var(--canvas);border-bottom:1px solid var(--espresso-700);">
    <div class="container space-y-8">
      <div class="flex-between">
        <div style="max-width:42rem;" class="space-y-2">
          <p class="eyebrow" style="color:var(--terracotta-border);">Conceptual process diagram · Static illustration</p>
          <h2 class="h2-section" style="color:#fff;">The five stages</h2>
          <p class="text-sm" style="color:rgba(250,247,242,0.75);">
            Two strongly highlighted human gates control whether the fictional task advances, holds, or stops with a rejected record.
          </p>
        </div>
        <span class="font-mono text-xs" style="padding:0.35rem 0.75rem;border-radius:9999px;background:var(--espresso-900);border:1px solid var(--espresso-700);color:rgba(250,247,242,0.8);">
          Not a working simulation
        </span>
      </div>

      <div class="grid-5">
        <div class="p-5" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid var(--espresso-700);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-3"><span class="font-mono text-xs" style="color:var(--steel);">STAGE 1</span><span class="font-mono" style="font-size:10px;color:var(--steel);">Not a gate</span></div>
            <h3 class="h3-card" style="color:#fff;">Submit</h3>
            <p class="text-xs mt-2" style="color:rgba(250,247,242,0.75);line-height:1.55;">The fictional request enters the proposed workflow.</p>
          </div>
          <p class="font-mono mt-4" style="font-size:10px;color:rgba(250,247,242,0.55);padding-top:0.75rem;border-top:1px solid rgba(60,50,41,0.6);">This is not an approval gate.</p>
        </div>

        <div class="p-5" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid var(--espresso-700);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-3"><span class="font-mono text-xs" style="color:var(--steel);">STAGE 2</span><span class="font-mono" style="font-size:10px;color:var(--steel);">Not a gate</span></div>
            <h3 class="h3-card" style="color:#fff;">Prepare</h3>
            <p class="text-xs mt-2" style="color:rgba(250,247,242,0.75);line-height:1.55;">Context is assembled for the first reviewer.</p>
          </div>
          <p class="font-mono mt-4" style="font-size:10px;color:rgba(250,247,242,0.55);padding-top:0.75rem;border-top:1px solid rgba(60,50,41,0.6);">This is not an approval gate.</p>
        </div>

        <div class="p-5" style="border-radius:0.75rem;background:var(--espresso-800);border:2px solid var(--terracotta);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-3"><span class="font-mono text-xs" style="color:var(--terracotta-border);">STAGE 3 · GATE 1</span><span class="font-mono" style="font-size:10px;padding:0.125rem 0.5rem;border-radius:9999px;background:var(--terracotta);color:#fff;">Human gate</span></div>
            <h3 class="h3-card" style="color:#fff;">First human gate</h3>
            <p class="text-xs mt-2" style="color:rgba(250,247,242,0.85);line-height:1.55;">A named person would approve, pause or reject.</p>
          </div>
          <div class="font-mono mt-4 space-y-2" style="font-size:11px;padding-top:0.75rem;border-top:1px solid var(--espresso-700);">
            <div style="color:var(--approval);">Approve → proceed to Gate 2</div>
            <div style="color:var(--pause);">Pause → hold at this gate</div>
            <div style="color:var(--rejection);">Reject → skip Gate 2 → Record (rejected)</div>
          </div>
        </div>

        <div class="p-5" style="border-radius:0.75rem;background:var(--espresso-800);border:2px solid rgba(168,81,36,0.7);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-3"><span class="font-mono text-xs" style="color:var(--terracotta-border);">STAGE 4 · GATE 2</span><span class="font-mono" style="font-size:10px;color:var(--terracotta-border);">Conditional</span></div>
            <h3 class="h3-card" style="color:#fff;">Second human gate</h3>
            <p class="text-xs mt-2" style="color:rgba(250,247,242,0.85);line-height:1.55;">A second named person would approve, pause or reject. Reached only if the first gate approves.</p>
          </div>
          <div class="font-mono mt-4 space-y-2" style="font-size:11px;padding-top:0.75rem;border-top:1px solid var(--espresso-700);">
            <div style="color:var(--approval);">Approve → Record (approved)</div>
            <div style="color:var(--pause);">Pause → hold at this gate</div>
            <div style="color:var(--rejection);">Reject → Record (rejected)</div>
          </div>
        </div>

        <div class="p-5" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid rgba(46,140,131,0.5);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="flex-between mb-3"><span class="font-mono text-xs" style="color:var(--teal);">STAGE 5</span><span class="font-mono" style="font-size:10px;color:var(--steel);">Not a gate</span></div>
            <h3 class="h3-card" style="color:#fff;">Record</h3>
            <p class="text-xs mt-2" style="color:rgba(250,247,242,0.75);line-height:1.55;">The proposed record would show the stage, person and outcome.</p>
          </div>
          <p class="font-mono mt-4" style="font-size:10px;color:rgba(250,247,242,0.55);padding-top:0.75rem;border-top:1px solid rgba(60,50,41,0.6);">This is not an approval gate.</p>
        </div>
      </div>

      <div class="p-6" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid var(--espresso-700);">
        <p class="font-mono text-xs mb-4" style="text-transform:uppercase;color:rgba(250,247,242,0.7);">Conditional branch from First human gate</p>
        <div class="grid-2">
          <div class="p-4" style="border-radius:0.5rem;background:var(--espresso-950);border:1px solid rgba(61,149,120,0.4);">
            <span class="font-mono text-xs" style="color:var(--approval);text-transform:uppercase;">Branch A · Gate 1 Approves</span>
            <p class="text-sm mt-1" style="color:rgba(250,247,242,0.85);">Second human gate opens → only approval at both gates lets Record store an approved status.</p>
          </div>
          <div class="p-4" style="border-radius:0.5rem;background:var(--espresso-950);border:1px solid rgba(199,107,103,0.4);">
            <span class="font-mono text-xs" style="color:var(--rejection);text-transform:uppercase;">Branch B · Gate 1 Rejects</span>
            <p class="text-sm mt-1" style="color:rgba(250,247,242,0.85);">Second human gate does NOT open → business action stops → task goes directly to Record with a rejected status.</p>
          </div>
        </div>
      </div>

      ${renderAuditRecordPreview('Conceptual final audit record (illustrative only)', [
        { stage: '1. Submit & 2. Prepare', actor: 'Fictional requester', outcome: 'Recorded', note: 'Request entered and context assembled. Neither stage is an approval gate.' },
        { stage: '3. First human gate', actor: 'First named reviewer', outcome: 'Approved', note: 'First reviewer approved; second human gate opened.' },
        { stage: '4. Second human gate', actor: 'Second named reviewer', outcome: 'Paused', note: 'Held at second gate until clarification; silence did not advance.' },
        { stage: '5. Record', actor: 'Described audit trail', outcome: 'Recorded', note: 'Final outcome preserved with stage, person, and decision note.' },
      ])}
    </div>
  </section>

  <!-- Sample figures & Arithmetic -->
  <section class="section bg-surface">
    <div class="container space-y-10">
      <div class="grid-2">
        <div class="card-canvas p-6">
          <h2 class="h3-card mb-3">Timeline</h2>
          <p class="text-sm text-muted" style="line-height:1.65;">
            The walkthrough is one pass through the five stages, read in order. It is not an implementation calendar. There is nothing to ship, so there is no week in which the path would go live.
          </p>
        </div>
        <div class="card-canvas p-6">
          <h2 class="h3-card mb-3">What would be measured</h2>
          <ul class="space-y-2 text-sm text-muted">
            <li>• Whether a reader can name the stage the task is in.</li>
            <li>• Whether a reader can see who may act at each gate.</li>
            <li>• Whether pause and reject are different from approval.</li>
            <li>• Whether the audit trail is described without a success rate.</li>
          </ul>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="h2-section">Sample figures</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Sample figure</th><th>Value</th><th>What it means</th></tr>
            </thead>
            <tbody>
              ${sampleFigures
                .map(
                  ([m, v, w]) => `<tr>
                    <td class="font-medium">${m}</td>
                    <td class="font-mono text-terracotta" style="white-space:nowrap;">${v}</td>
                    <td class="text-muted">${w}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card-canvas p-8 space-y-4">
        <h2 class="h2-section">How the sample numbers are calculated</h2>
        <p class="text-base text-muted" style="line-height:1.65;">
          The sample workflow walkthrough has five stages. Two of those stages are human approval gates. 5 − 2 = 3 stages that move or record the task and do not themselves approve it. The three are Submit, Prepare and Record. The two gates are the places a person can pause or reject.
        </p>
        <p class="text-base text-muted" style="line-height:1.65;">
          If the first gate rejects, the task goes to Record with a rejected status and the second gate does not open. If the first gate approves, the second gate opens and can approve, pause or reject.
        </p>
        <p class="text-base text-muted" style="line-height:1.65;">
          Only approval at both gates would let Record store an approved status. Two gates on a five-stage path is a description of the shape. It is not a completion rate and not a success rate. Nothing in the arithmetic ran in software.
        </p>
      </div>

      <div class="grid-3">
        <div class="card p-6">
          <h2 class="h3-card mb-4">Limitations</h2>
          <ul class="space-y-2 text-sm text-muted" style="line-height:1.6;">
            <li>• The task is fictional.</li>
            <li>• This is a sample workflow walkthrough, not a deployment.</li>
            <li>• Not a live product. No feature in the walkthrough is available, in beta or shipping.</li>
            <li>• The walkthrough does not claim a success rate, an integration, autonomous execution, a certification or uptime.</li>
            <li>• Pause and reject are described. They cannot be clicked, because the product is not available to log into.</li>
            <li>• The audit trail is an explanation of what a record would contain. This website did not write a trail to a database.</li>
          </ul>
        </div>
        <div class="card p-6">
          <h2 class="h3-card mb-4">Lessons this example is meant to show</h2>
          <ol class="space-y-3 text-sm text-muted" style="line-height:1.6;">
            <li><strong style="color:var(--ink);">1. Separate preparation from the action.</strong> Prepare can assemble context. It should not be the approval.</li>
            <li><strong style="color:var(--ink);">2. Put pause and reject on the gate in plain language,</strong> or reviewers will invent a side channel in mail.</li>
            <li><strong style="color:var(--ink);">3. Store the rejection as carefully as the approval.</strong> A path that only remembers yes is not an audit trail.</li>
          </ol>
        </div>
        <div class="panel-dark p-6">
          <h2 class="h3-card mb-4" style="color:#fff;">Evidence required to publish this as a real case study</h2>
          <ul class="space-y-2 text-sm" style="color:rgba(250,247,242,0.82);line-height:1.6;">
            <li>• Application source for an Operator product.</li>
            <li>• A design record reviewed by the people who would approve the real request.</li>
            <li>• An audit-trail export from a system that had actually stored one.</li>
            <li>• Permission from a real company if a later walkthrough were about its workflow.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 12. Insights overview
writePage('/insights/', {
  title: 'Insights',
  description: 'Notes on supervision, responsibility, human gates, and readable audit records in the Operator product concept.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Insights' }])}
      ${renderConceptBadge('EDITORIAL NOTES — PRODUCT CONCEPT')}
      <h1 class="h1-page">Notes on supervision, responsibility and records.</h1>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container">
      <div class="grid-2">
        <article class="card-canvas p-8" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="eyebrow">Note 01</span>
            <h2 class="h2-section mt-3">Supervision means a person can pause or reject the task</h2>
            <p class="lead mt-4">A supervised path names the human gate. It does not mean the software was watched in production.</p>
          </div>
          <div class="mt-6" style="padding-top:1.25rem;border-top:1px solid var(--surface-border);">
            <a href="/insights/supervision-means-a-person-can-pause-or-reject-the-task/" class="text-sm font-medium text-terracotta">Read article →</a>
          </div>
        </article>
        <article class="card-canvas p-8" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="eyebrow">Note 02</span>
            <h2 class="h2-section mt-3">Auditability is a record someone can read later</h2>
            <p class="lead mt-4">An audit trail would show the stage, the person and the outcome. A diagram on a page is not that record.</p>
          </div>
          <div class="mt-6" style="padding-top:1.25rem;border-top:1px solid var(--surface-border);">
            <a href="/insights/auditability-is-a-record-someone-can-read-later/" class="text-sm font-medium text-terracotta">Read article →</a>
          </div>
        </article>
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 13. Insight 1
writePage('/insights/supervision-means-a-person-can-pause-or-reject-the-task/', {
  title: 'Supervision means a person can pause or reject the task',
  description: 'A supervised path names the human gate. It does not mean the software was watched in production.',
  body: `
  <article>
    <header class="bg-architectural-grid section-hero">
      <div class="container-narrow space-y-4">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights/' }, { label: 'Supervision' }])}
        ${renderConceptBadge('EDITORIAL NOTE 01 · PRODUCT CONCEPT')}
        <h1 class="h1-page">Supervision means a person can pause or reject the task</h1>
        <p class="lead">A supervised path names the human gate. It does not mean the software was watched in production.</p>
      </div>
    </header>
    <div class="section bg-surface">
      <div class="container-narrow space-y-8 text-base text-muted" style="line-height:1.7;">
        <section class="space-y-3">
          <h2 class="h2-section">A human gate must have a named role</h2>
          <p>When responsibility is left vague, a workflow looks supervised on paper while nobody actually holds the authority to stop a task. In the Operator concept, a human gate is tied to a named role rather than an anonymous queue.</p>
        </section>
        <blockquote class="card-canvas p-6 font-serif" style="border-left:4px solid var(--terracotta);font-size:1.5rem;color:var(--ink);">
          “Silence is not approval. Preparation does not create permission.”
        </blockquote>
        <section class="space-y-3">
          <h2 class="h2-section">Three distinct acts: approve, pause, reject</h2>
          <p><strong style="color:var(--ink);">Approval is a decision.</strong> The named reviewer explicitly permits the task to move to the next allowed stage.</p>
          <p><strong style="color:var(--ink);">Pause is a hold.</strong> The task remains at the human gate until the reviewer resumes or stops it. A timer cannot convert silence into consent.</p>
          <p><strong style="color:var(--ink);">Reject stops the business action.</strong> The task does not advance to subsequent gates or downstream actions, and the rejection remains part of the described record.</p>
        </section>
        <div class="panel-dark p-6 space-y-3">
          <div class="flex-between font-mono text-xs" style="color:rgba(250,247,242,0.65);">
            <span>CONCEPTUAL GATE AUTHORITY</span><span>Not a live interface</span>
          </div>
          <div class="grid-3">
            <div class="status-pill status-approved" style="padding:0.75rem;border-radius:0.5rem;">Approve → Next permitted stage</div>
            <div class="status-pill status-paused" style="padding:0.75rem;border-radius:0.5rem;">Pause → Held at human gate</div>
            <div class="status-pill status-rejected" style="padding:0.75rem;border-radius:0.5rem;">Reject → Business action stops</div>
          </div>
        </div>
        <section class="space-y-3">
          <h2 class="h2-section">A concept diagram does not prove production supervision</h2>
          <p>Writing down where human gates belong is the beginning of workflow design, not proof of running software. Operator is a written concept; no live application exists on this site to watch or run tasks in production.</p>
        </section>
        <div class="flex-between text-sm" style="padding-top:1.5rem;border-top:1px solid var(--surface-border);">
          <a href="/insights/" class="text-muted">← Back to Insights</a>
          <a href="/insights/auditability-is-a-record-someone-can-read-later/" class="font-medium text-terracotta">Next note: Auditability is a record someone can read later →</a>
        </div>
      </div>
    </div>
  </article>
  ${renderCtaBand()}
  `,
});

// 14. Insight 2
writePage('/insights/auditability-is-a-record-someone-can-read-later/', {
  title: 'Auditability is a record someone can read later',
  description: 'An audit trail would show the stage, the person and the outcome. A diagram on a page is not that record.',
  body: `
  <article>
    <header class="bg-architectural-grid section-hero">
      <div class="container-narrow space-y-4">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights/' }, { label: 'Auditability' }])}
        ${renderConceptBadge('EDITORIAL NOTE 02 · PRODUCT CONCEPT')}
        <h1 class="h1-page">Auditability is a record someone can read later</h1>
        <p class="lead">An audit trail would show the stage, the person and the outcome. A diagram on a page is not that record.</p>
      </div>
    </header>
    <div class="section bg-surface">
      <div class="container-narrow space-y-8 text-base text-muted" style="line-height:1.7;">
        <section class="space-y-3">
          <h2 class="h2-section">Stage, person, and outcome</h2>
          <p>A reviewer months after a decision cannot rely on chat fragments or personal recollection. In the Operator concept, a readable record must identify the workflow stage, the responsible person or role, and the outcome reached.</p>
        </section>
        <blockquote class="card-canvas p-6 font-serif" style="border-left:4px solid var(--terracotta);font-size:1.5rem;color:var(--ink);">
          “A path that only remembers yes is not an audit trail.”
        </blockquote>
        <section class="space-y-3">
          <h2 class="h2-section">Rejections must not disappear from the history</h2>
          <p>If earlier rejections or pauses are quietly discarded, the final record misrepresents how the decision was reached. Storing a rejection with the same care as an approval is essential to understanding why a task changed or stopped.</p>
        </section>
        ${renderAuditRecordPreview('Described record structure (not a live database)', [
          { stage: 'First human gate', actor: 'Named reviewer', outcome: 'Rejected', note: 'Preserved in the described history rather than deleted.' },
          { stage: 'Record', actor: 'Audit trail structure', outcome: 'Recorded', note: 'Shows stage, responsible role, and outcome for a later reader.' },
        ])}
        <section class="space-y-3">
          <h2 class="h2-section">A diagram is not an actual stored record</h2>
          <p>A diagram describing an audit trail is not an actual stored record. Operator does not currently store real workflow histories, and this website does not write any records to a database.</p>
        </section>
        <div class="flex-between text-sm" style="padding-top:1.5rem;border-top:1px solid var(--surface-border);">
          <a href="/insights/supervision-means-a-person-can-pause-or-reject-the-task/" class="text-muted">← Previous note</a>
          <a href="/walkthrough/" class="font-medium text-terracotta">See the sample walkthrough →</a>
        </div>
      </div>
    </div>
  </article>
  ${renderCtaBand()}
  `,
});

// 15. About
writePage('/about/', {
  title: 'About',
  description: 'About Operator: a software product concept for supervised work, human gates, and auditability. Brand of Nxtfluencez LLC.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'About' }])}
      ${renderConceptBadge()}
      <h1 class="h1-page">About Operator</h1>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container grid-12" style="align-items:start;">
      <div class="col-7 space-y-6 text-base text-muted" style="line-height:1.7;">
        <p style="color:var(--ink);font-weight:500;font-size:1.125rem;">
          Operator is a software product concept for supervised work. The pages describe how a task might move through stages, human gates and an audit trail. They do not describe a system anyone can use.
        </p>
        <p>This site can state the limit plainly: no Operator application source was present in this website repository, so no feature is described as available, in beta or shipping. Every capability is a product direction.</p>
        <p>A public domain for Operator is not confirmed in this project. There is no login, no status page, and no record of completed workflows.</p>
        <p>Workforce design, workflow building, supervised execution, business memory, approvals and human gates, and measurement are directions. None of them is a live feature.</p>
        <div class="pt-4">
          <h2 class="h3-card mb-4">The six concept areas</h2>
          <div class="grid-2" style="gap:0.75rem;">
            ${PLATFORM_AREAS.map(
              (a) => `<a href="${a.href}" class="card-canvas p-4 block">
                <div class="font-serif text-lg font-medium">${a.title}</div>
                <div class="text-xs text-muted mt-1">${a.shortDesc}</div>
              </a>`
            ).join('')}
          </div>
        </div>
      </div>

      <aside class="col-5 space-y-6">
        <div class="panel-dark p-6 space-y-4">
          <div>
            <span class="font-mono text-xs" style="text-transform:uppercase;color:var(--terracotta-border);">Legal operator</span>
            <p class="text-base mt-2" style="color:#fff;line-height:1.6;">${SITE.legalOperator}</p>
          </div>
          <div style="padding-top:1rem;border-top:1px solid rgba(60,50,41,0.7);">
            <span class="font-mono text-xs" style="text-transform:uppercase;color:rgba(250,247,242,0.65);">Company address</span>
            <address class="text-base mt-2" style="font-style:normal;color:#fff;line-height:1.6;">
              8 The Green<br/>STE A<br/>Dover, DE 19901<br/>United States
            </address>
            <p class="text-xs mt-3" style="color:rgba(250,247,242,0.72);">
              This address is published as the company address supplied for the site. It is not described as a place to visit.
            </p>
          </div>
        </div>
        <div class="card-canvas p-6">
          <p class="font-mono text-xs text-subtle mb-2" style="text-transform:uppercase;">Product status</p>
          <p class="text-sm text-muted" style="line-height:1.6;">No Operator application is available to log into. All diagrams on this website are conceptual illustrations.</p>
        </div>
      </aside>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 16. FAQs
const faqs = [
  ['General', 'What is Operator?', 'A software concept for supervised work. The idea is a path with human gates and an audit trail. It is not a live application, and every capability is a product direction.'],
  ['Access', 'Can I log in?', 'No. The product is not available to log into. No Operator application source was present in this website repository.'],
  ['Status', 'Is any part of Operator a live feature?', 'No. Not a live product. Workforce design, workflow building, supervised execution, business memory, approvals and human gates, and measurement are not live features. No feature is described as available, in beta or shipping.'],
  ['Supervision', 'Will it carry out work on its own?', 'No. The concept does not include autonomous execution. A person can pause or reject the task at a human gate. Nothing on this site runs a task.'],
  ['Claims', 'Do you state a success rate, an integration, a certification or uptime?', 'No. None of those are claimed. The sample workflow walkthrough only shows how a fictional task would move and where a person could pause or reject it.'],
  ['Contact', 'How do I talk about a workflow?', 'Use the contact page to discuss a workflow. The form does not send email until an inbox is connected, and the page says so.'],
  ['Workforce design', 'Can I assign work to someone in Operator?', 'No. The workforce design area is not a live feature. These pages can describe a role map. They cannot assign work.'],
  ['Workforce design', 'Does this hire or schedule people?', 'No. Workforce design in this concept is a description of responsibility, not a staffing service and not software you can run.'],
];

writePage('/faqs/', {
  title: 'FAQs',
  description: 'Questions about Operator, its product-concept status, human gates, and why no live application or login exists.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'FAQs' }])}
      ${renderConceptBadge()}
      <h1 class="h1-page">Questions about Operator</h1>
      <p class="lead" style="max-width:42rem;">Direct answers about what Operator is today, what the concept describes, and what does not exist.</p>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container-narrow">
      <div class="space-y-3" data-faq-accordion>
        ${faqs
          .map(
            ([cat, q, a], i) => `<div class="faq-item">
              <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-panel-${i}" id="faq-trigger-${i}" data-faq-trigger>
                <div>
                  <span class="font-mono text-subtle block mb-1" style="font-size:10px;text-transform:uppercase;">${cat}</span>
                  <span class="font-serif text-lg font-medium">${q}</span>
                </div>
                <span class="faq-icon" data-faq-icon aria-hidden="true">+</span>
              </button>
              <div id="faq-panel-${i}" role="region" aria-labelledby="faq-trigger-${i}" class="faq-panel hidden">${a}</div>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `,
});

// 17. Contact
writePage('/contact/', {
  title: 'Contact',
  description: 'Discuss a workflow with Operator. Local form check only; this form does not send email or connect to an inbox.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
      ${renderConceptBadge('LOCAL VALIDATION ONLY — NO INBOX CONNECTED')}
      <h1 class="h1-page">Discuss a workflow</h1>
      <p class="lead" style="max-width:42rem;">
        Tell us the workflow you have in mind, who would need to pause or reject it, and what a later reader would need to see.
      </p>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container-narrow space-y-8">
      <div class="bg-terracotta-soft p-5 space-y-2" style="border-radius:1rem;">
        <p class="font-mono text-xs text-terracotta font-medium" style="text-transform:uppercase;">Notice</p>
        <p class="text-sm font-medium">Do not send credentials or customer records through this form. It is not connected to an inbox yet.</p>
        <p class="text-xs text-muted">This form does not send email. Submitting it only checks that the fields are filled in. Nothing is delivered to an inbox.</p>
      </div>

      <form id="operator-contact-form" novalidate class="card-canvas p-8 space-y-6">
        <div>
          <label for="contact-name" class="block text-sm font-medium mb-2">Name <span class="text-terracotta" aria-hidden="true">*</span></label>
          <input id="contact-name" name="name" type="text" required autocomplete="name" class="input" placeholder="Your name"/>
          <p id="error-name" class="hidden text-xs mt-1" style="color:var(--rejection);" role="alert"></p>
        </div>
        <div>
          <label for="contact-email" class="block text-sm font-medium mb-2">Work email <span class="text-terracotta" aria-hidden="true">*</span></label>
          <input id="contact-email" name="email" type="email" required autocomplete="email" class="input" placeholder="you@company.example"/>
          <p id="error-email" class="hidden text-xs mt-1" style="color:var(--rejection);" role="alert"></p>
        </div>
        <div>
          <label for="contact-org" class="block text-sm font-medium mb-2">Organisation <span class="text-terracotta" aria-hidden="true">*</span></label>
          <input id="contact-org" name="organisation" type="text" required autocomplete="organization" class="input" placeholder="Organisation name"/>
          <p id="error-org" class="hidden text-xs mt-1" style="color:var(--rejection);" role="alert"></p>
        </div>
        <div>
          <label for="contact-need" class="block text-sm font-medium mb-2">What do you need? <span class="text-terracotta" aria-hidden="true">*</span></label>
          <textarea id="contact-need" name="need" rows="5" required class="input" placeholder="Describe the workflow, who would approve, pause, or reject it, and what a later reader would need to see."></textarea>
          <p id="error-need" class="hidden text-xs mt-1" style="color:var(--rejection);" role="alert"></p>
        </div>
        <div class="flex-wrap-gap">
          <button type="submit" class="btn-primary">Check message</button>
          <a id="mailto-link" href="mailto:?subject=Operator%20workflow%20discussion" class="btn-secondary hidden">Open draft in your email client (mailto:)</a>
        </div>
        <div id="form-status" role="status" aria-live="polite" class="hidden p-4 text-sm" style="border-radius:0.75rem;border:1px solid transparent;"></div>
      </form>
    </div>
  </section>
  `,
});

// 18. Privacy and legal notice
writePage('/privacy-and-legal/', {
  title: 'Privacy and legal notice',
  description: 'Describes the Operator website as built today: static files, no account, no analytics, and local-only contact form validation.',
  body: `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Privacy and legal notice' }])}
      ${renderConceptBadge('SITE NOTICE — STATIC BUILD')}
      <h1 class="h1-page">Privacy and legal notice</h1>
      <p class="lead" style="max-width:46rem;">
        This page describes the Operator website as it is built today. It is not a complete privacy policy or a set of commercial terms, and it should be reviewed by counsel before the site is treated as the company's legal notice.
      </p>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container-narrow space-y-8 text-base text-muted" style="line-height:1.7;">
      <div class="space-y-3">
        <h2 class="h2-section">What this website does</h2>
        <p>The pages are static files. There is no account, no payment, and no analytics or advertising tag in this build. The contact form does not transmit what you type. It checks the fields in your browser and then tells you that nothing was sent.</p>
      </div>
      <div class="space-y-3">
        <h2 class="h2-section">What is not published here</h2>
        <p>Refund rules, fees, response-time promises, and contract terms are not stated on this website. Any engagement would need its own written agreement.</p>
      </div>
      <div class="card-canvas p-6 space-y-4">
        <div>
          <h2 class="h3-card">Legal operator</h2>
          <p class="mt-2" style="color:var(--ink);">${SITE.legalOperator}</p>
        </div>
        <div style="padding-top:1rem;border-top:1px solid var(--surface-border);">
          <h3 class="font-mono text-xs text-subtle" style="text-transform:uppercase;">Address</h3>
          <p class="mt-2" style="color:var(--ink);">${SITE.address}.</p>
          <p class="text-sm text-muted mt-2">This is the company address supplied for the site, not a visitor office.</p>
        </div>
      </div>
      <p class="text-sm text-subtle" style="padding-top:1.5rem;border-top:1px solid var(--surface-border);">
        If analytics, advertising, cookies, server-side data collection, or form transmission are introduced later, this page must be updated to reflect the actual implementation.
      </p>
    </div>
  </section>
  `,
});

// Sitemap.xml & robots.txt & favicon.svg
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_ROUTES.map((r) => `  <url>\n    <loc>${r}</loc>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');
fs.writeFileSync(
  path.join(ROOT, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="8" fill="#16110D"/><circle cx="9" cy="16" r="3" fill="#FAF7F2"/><path d="M12 16H17" stroke="#8C9BA8" stroke-width="1.75" stroke-linecap="round"/><rect x="17" y="10" width="4" height="12" rx="2" fill="#A85124"/><path d="M21 16H24" stroke="#8C9BA8" stroke-width="1.75" stroke-linecap="round"/><circle cx="25" cy="16" r="2.25" stroke="#FAF7F2" stroke-width="1.75"/></svg>\n`,
  'utf8'
);

console.log(`Built ${ALL_ROUTES.length} static pages + sitemap.xml + robots.txt + favicon.svg`);
