import {
  PLATFORM_AREAS,
  SITE,
  renderAuditRecordPreview,
  renderBreadcrumbs,
  renderConceptBadge,
  renderCtaBand,
  renderPlatformDiagram,
} from './build-shared.mjs';

export function renderHomePage() {
  return `
  <!-- Section 1: Split-Screen Hero -->
  <section class="bg-architectural-grid section-hero">
    <div class="container">
      <div class="grid-12" style="align-items:center;">
        <div class="col-6 space-y-6">
          ${renderConceptBadge('SUPERVISED WORK · PRODUCT CONCEPT')}
          <h1 class="h1-hero">A product direction for work a person can pause or reject.</h1>
          <p class="lead" style="max-width:36rem;">
            Operator is a written concept for software that would help a team describe work, move a task through human gates, and keep a record. You cannot use it today. No feature is described as available, in beta, or shipping.
          </p>
          <div class="flex-wrap-gap">
            <a href="/contact/" class="btn-primary">Discuss a workflow</a>
            <a href="/walkthrough/" class="btn-secondary">See a sample walkthrough</a>
          </div>
          <p class="font-mono text-xs text-subtle">
            Not a live product. No Operator application is available to log into.
          </p>
        </div>

        <div class="col-6">
          <div class="panel-dark p-6">
            <div class="flex-between" style="padding-bottom:1rem;border-bottom:1px solid rgba(60,50,41,0.7);">
              <div>
                <p class="font-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:var(--terracotta-border);">CONCEPT ILLUSTRATION</p>
                <p class="text-xs mt-1" style="color:rgba(250,247,242,0.72);">Concept illustration — not a live application.</p>
              </div>
              <span class="font-mono" style="padding:0.25rem 0.625rem;border-radius:9999px;background:var(--espresso-800);border:1px solid var(--espresso-700);font-size:10px;text-transform:uppercase;color:rgba(250,247,242,0.8);">
                5-stage path · 2 gates
              </span>
            </div>

            <div class="flex-wrap-gap mt-4" style="gap:0.5rem;">
              <span class="font-mono" style="display:inline-flex;align-items:center;gap:0.375rem;padding:0.25rem 0.75rem;border-radius:9999px;background:var(--espresso-800);border:1px solid var(--espresso-700);font-size:11px;">
                <span class="dot dot-steel"></span>Task movement
              </span>
              <span class="font-mono" style="display:inline-flex;align-items:center;gap:0.375rem;padding:0.25rem 0.75rem;border-radius:9999px;background:#fff;color:var(--ink);font-size:11px;font-weight:500;">
                <span class="dot dot-terracotta"></span>Human decision
              </span>
              <span class="font-mono" style="display:inline-flex;align-items:center;gap:0.375rem;padding:0.25rem 0.75rem;border-radius:9999px;background:var(--espresso-800);border:1px solid var(--espresso-700);font-size:11px;">
                <span class="dot dot-teal"></span>Record keeping
              </span>
            </div>

            <div class="mt-4 p-4 space-y-3" style="border-radius:0.75rem;background:var(--espresso-900);border:1px solid rgba(60,50,41,0.75);">
              <div class="grid-2" style="gap:0.625rem;">
                <div style="border-radius:0.5rem;background:var(--espresso-800);border:1px solid var(--espresso-700);padding:0.75rem;">
                  <div class="flex-between">
                    <span class="font-mono" style="font-size:10px;color:var(--steel);text-transform:uppercase;">Stage 01</span>
                    <span class="font-mono" style="font-size:9px;padding:0.125rem 0.375rem;border-radius:0.25rem;background:var(--espresso-950);color:var(--steel);">Movement</span>
                  </div>
                  <p class="text-sm font-medium mt-1" style="color:#fff;">1. Submit</p>
                  <p style="font-size:11px;color:rgba(250,247,242,0.65);margin-top:0.15rem;">Request enters path</p>
                </div>
                <div style="border-radius:0.5rem;background:var(--espresso-800);border:1px solid var(--espresso-700);padding:0.75rem;">
                  <div class="flex-between">
                    <span class="font-mono" style="font-size:10px;color:var(--steel);text-transform:uppercase;">Stage 02</span>
                    <span class="font-mono" style="font-size:9px;padding:0.125rem 0.375rem;border-radius:0.25rem;background:var(--espresso-950);color:var(--steel);">Movement</span>
                  </div>
                  <p class="text-sm font-medium mt-1" style="color:#fff;">2. Prepare</p>
                  <p style="font-size:11px;color:rgba(250,247,242,0.65);margin-top:0.15rem;">Context assembled</p>
                </div>
              </div>

              <div style="display:flex;align-items:center;gap:0.5rem;padding:0.15rem 0.25rem;">
                <div style="height:1px;flex:1;background:var(--espresso-700);"></div>
                <span class="font-mono" style="font-size:10px;color:rgba(250,247,242,0.6);text-transform:uppercase;letter-spacing:0.06em;">Action waits for human gates</span>
                <div style="height:1px;flex:1;background:var(--espresso-700);"></div>
              </div>

              <div style="border-radius:0.5rem;background:var(--espresso-800);border:2px solid rgba(168,81,36,0.85);padding:0.875rem;">
                <div class="flex-between">
                  <span class="font-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:var(--terracotta-border);font-weight:500;">
                    ● Stage 03 · First human gate
                  </span>
                  <span class="font-mono" style="font-size:10px;padding:0.125rem 0.5rem;border-radius:9999px;background:var(--espresso-950);border:1px solid var(--espresso-700);">Human decision</span>
                </div>
                <p class="text-xs mt-2" style="color:rgba(250,247,242,0.82);">
                  Named reviewer holds authority. Silence does not advance the task.
                </p>
                <div class="flex-wrap-gap mt-3" style="gap:0.4rem;">
                  <span class="status-pill status-approved">Approved → Gate 2</span>
                  <span class="status-pill status-paused">Paused · Held here</span>
                  <span class="status-pill status-rejected">Rejected → Record</span>
                </div>
              </div>

              <div style="border-radius:0.5rem;background:var(--espresso-800);border:1px solid rgba(168,81,36,0.55);padding:0.875rem;">
                <div class="flex-between">
                  <span class="font-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:#fff;font-weight:500;">
                    ● Stage 04 · Second human gate
                  </span>
                  <span class="font-mono" style="font-size:10px;color:rgba(250,247,242,0.65);">Reached only if Gate 1 approves</span>
                </div>
                <div class="flex-wrap-gap mt-2" style="gap:0.4rem;">
                  <span class="status-pill status-approved">Approved</span>
                  <span class="status-pill status-paused">Paused</span>
                  <span class="status-pill status-rejected">Rejected</span>
                </div>
              </div>

              <div style="border-radius:0.5rem;background:var(--espresso-950);border:1px solid rgba(46,140,131,0.45);padding:0.875rem;">
                <div class="flex-between">
                  <span class="font-mono" style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:var(--teal);">Stage 05 · Record keeping</span>
                  <span class="font-mono" style="font-size:10px;color:rgba(250,247,242,0.6);">Described audit trail</span>
                </div>
                <p class="text-sm font-medium mt-1" style="color:#fff;">5. Record</p>
                <p style="font-size:11px;color:rgba(250,247,242,0.72);margin-top:0.15rem;">
                  Preserves stage, responsible person, and final outcome (approved or rejected).
                </p>
              </div>
            </div>

            <div class="flex-between mt-4 font-mono" style="padding-top:0.75rem;border-top:1px solid rgba(60,50,41,0.65);font-size:11px;color:rgba(250,247,242,0.6);">
              <span>Illustrative diagram only</span>
              <span>No live execution</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 2: The problem -->
  <section class="section bg-surface">
    <div class="container">
      <div style="max-width:42rem;" class="space-y-4 mb-10">
        <p class="eyebrow">The problem</p>
        <h2 class="h2-section">The path of a task is still a story.</h2>
        <p class="lead">
          Work moves through chat, mail, and spreadsheets. Later, nobody can say who was allowed to stop it. Operator is a concept for making that path explicit. Not a live product.
        </p>
      </div>

      <div class="grid-2">
        <div class="card-canvas p-8">
          <div class="flex-between mb-6" style="padding-bottom:1rem;border-bottom:1px solid var(--surface-border);">
            <h3 class="h3-card">Before</h3>
            <span class="font-mono text-subtle" style="font-size:11px;text-transform:uppercase;">Informal path</span>
          </div>
          <ol class="space-y-4 text-sm text-muted">
            ${[
              'A request arrives in email.',
              'A colleague forwards it.',
              'Someone gives verbal approval.',
              'Another person makes a change.',
              'The original decision becomes difficult to reconstruct.',
            ]
              .map(
                (t, i) => `<li style="display:flex;gap:0.75rem;"><span class="font-mono text-xs text-subtle">0${i + 1}</span><span>${t}</span></li>`
              )
              .join('')}
          </ol>
        </div>

        <div class="panel-dark p-8">
          <div class="flex-between mb-6" style="padding-bottom:1rem;border-bottom:1px solid rgba(60,50,41,0.7);">
            <h3 class="h3-card" style="color:#fff;">Proposed direction</h3>
            <span class="font-mono" style="font-size:11px;text-transform:uppercase;color:var(--terracotta-border);">Concept only</span>
          </div>
          <ol class="space-y-4 text-sm" style="color:rgba(250,247,242,0.85);">
            ${[
              'Named workflow.',
              'Defined stages.',
              'Identified human gates.',
              'Clear approve, pause and reject outcomes.',
              'A described audit record.',
            ]
              .map(
                (t, i) => `<li style="display:flex;gap:0.75rem;"><span class="font-mono text-xs" style="color:var(--terracotta-border);">0${i + 1}</span><span>${t}</span></li>`
              )
              .join('')}
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 3: Who it is for -->
  <section class="section bg-canvas">
    <div class="container">
      <div class="mb-10" style="max-width:42rem;">
        <p class="eyebrow mb-2">Who it is for</p>
        <h2 class="h2-section">The buyers this work is built around.</h2>
      </div>
      <div class="grid-4">
        ${[
          { title: 'Operations leads', body: 'You want a repeated approval path written down before any software exists. Operator is a direction for that path, not a system you can open.' },
          { title: 'Reviewers', body: 'You need a named place to pause or reject a task. In the concept, that place is a human gate. There is no screen to sign in to.' },
          { title: 'People who inherit a decision later', body: 'You need to see who moved a task and what they decided. The concept calls that an audit trail. These pages only describe it.' },
          { title: 'Founders sketching supervised work', body: 'You are deciding whether a future tool should keep a person in the loop. This site is the sketch. It is not a build.' },
        ]
          .map(
            (b) => `<div class="card p-6" style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <h3 class="h3-card">${b.title}</h3>
                <p class="text-sm text-muted mt-3" style="line-height:1.6;">${b.body}</p>
              </div>
              <p class="font-mono text-subtle mt-6" style="font-size:10px;text-transform:uppercase;padding-top:0.75rem;border-top:1px solid var(--surface-border);">Product direction</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- Section 4: Platform overview -->
  <section class="section bg-surface">
    <div class="container">
      <div class="flex-between mb-10">
        <div>
          <p class="eyebrow mb-2">Platform concept</p>
          <h2 class="h2-section">Six areas of one supervised-work concept.</h2>
        </div>
        <a href="/platform/" class="text-sm font-medium text-terracotta">View platform directory →</a>
      </div>

      <div class="grid-3">
        ${PLATFORM_AREAS.map(
          (a) => `<a href="${a.href}" class="card-canvas p-6" style="display:flex;flex-direction:column;justify-content:space-between;gap:1.25rem;">
            <div class="space-y-2">
              <span class="concept-badge" style="font-size:10px;">
                <span class="dot dot-terracotta"></span>
                <span>${a.status}</span>
              </span>
              <h3 class="h3-card mt-2">${a.title}</h3>
              <p class="text-sm text-muted" style="line-height:1.6;">${a.shortDesc}</p>
            </div>
            ${renderPlatformDiagram(a.slug)}
            <div class="flex-between text-xs font-medium" style="padding-top:0.75rem;border-top:1px solid var(--surface-border);">
              <span>Read concept direction</span>
              <span>→</span>
            </div>
          </a>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- Section 5: Human control -->
  <section class="section bg-dark-grid" style="color:var(--canvas);border-bottom:1px solid var(--espresso-700);">
    <div class="container space-y-10">
      <div style="max-width:42rem;" class="space-y-3">
        <p class="eyebrow" style="color:var(--terracotta-border);">Human control</p>
        <h2 class="h2-section" style="color:#fff;">Put the human gates in the path first.</h2>
        <p class="lead" style="color:rgba(250,247,242,0.8);">
          The concept would define stages, name the people who may approve, and record pause or reject. A business action would not proceed on its own.
        </p>
      </div>

      <div class="p-6" style="border-radius:1rem;background:var(--espresso-900);border:1px solid var(--espresso-700);">
        <div class="flex-between mb-6">
          <span class="font-mono text-xs" style="text-transform:uppercase;color:rgba(250,247,242,0.7);">Conceptual progression</span>
          <span class="font-mono text-xs" style="color:rgba(250,247,242,0.55);">Preparation is separated from approval</span>
        </div>
        <div class="grid-5">
          <div class="p-4" style="border-radius:0.75rem;background:var(--espresso-800);border:1px solid var(--espresso-700);">
            <span class="font-mono" style="font-size:10px;color:var(--steel);text-transform:uppercase;">Preparation</span>
            <p class="text-sm font-medium mt-1" style="color:#fff;">Prepare task</p>
          </div>
          <div class="p-4" style="border-radius:0.75rem;background:var(--espresso-800);border:2px solid var(--terracotta);">
            <span class="font-mono" style="font-size:10px;color:var(--terracotta-border);text-transform:uppercase;">Authority point</span>
            <p class="text-sm font-medium mt-1" style="color:#fff;">Human gate</p>
          </div>
          <div class="p-4" style="border-radius:0.75rem;background:var(--espresso-800);border:1px solid var(--espresso-700);">
            <span class="font-mono" style="font-size:10px;color:var(--terracotta-border);text-transform:uppercase;">Act</span>
            <p class="text-sm font-medium mt-1" style="color:#fff;">Human decision</p>
          </div>
          <div class="p-4" style="border-radius:0.75rem;background:var(--espresso-800);border:1px solid var(--espresso-700);">
            <span class="font-mono" style="font-size:10px;color:var(--steel);text-transform:uppercase;">If approved</span>
            <p class="text-sm font-medium mt-1" style="color:#fff;">Next permitted stage</p>
          </div>
          <div class="p-4" style="border-radius:0.75rem;background:var(--espresso-950);border:1px solid rgba(46,140,131,0.5);">
            <span class="font-mono" style="font-size:10px;color:var(--teal);text-transform:uppercase;">History</span>
            <p class="text-sm font-medium mt-1" style="color:#fff;">Record</p>
          </div>
        </div>
      </div>

      <div class="grid-3">
        <div class="p-6" style="border-radius:1rem;background:var(--espresso-900);border:1px solid rgba(61,149,120,0.4);">
          <span class="status-pill status-approved mb-3">Approve</span>
          <p class="text-sm" style="color:rgba(250,247,242,0.85);line-height:1.65;">
            The named reviewer allows the task to proceed to the next permitted stage.
          </p>
        </div>
        <div class="p-6" style="border-radius:1rem;background:var(--espresso-900);border:1px solid rgba(213,163,78,0.4);">
          <span class="status-pill status-paused mb-3">Pause</span>
          <p class="text-sm" style="color:rgba(250,247,242,0.85);line-height:1.65;">
            The task is held at the human gate. Silence is not approval.
          </p>
        </div>
        <div class="p-6" style="border-radius:1rem;background:var(--espresso-900);border:1px solid rgba(199,107,103,0.4);">
          <span class="status-pill status-rejected mb-3">Reject</span>
          <p class="text-sm" style="color:rgba(250,247,242,0.85);line-height:1.65;">
            The business action stops. The rejection would remain part of the record.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 6: How it is meant to work -->
  <section class="section bg-surface">
    <div class="container">
      <div class="flex-between mb-10">
        <div>
          <p class="eyebrow mb-2">Method</p>
          <h2 class="h2-section">Four principles behind the product direction.</h2>
        </div>
        <a href="/how-it-is-meant-to-work/" class="btn-secondary">Explore how it is meant to work</a>
      </div>
      <div class="grid-4">
        ${[
          { n: '01', t: 'Name the workflow.', d: 'Start with one repeated task written in plain language.' },
          { n: '02', t: 'Place the human gates.', d: 'Separate preparation stages from human decision points.' },
          { n: '03', t: 'Say what pause and reject do.', d: 'Hold at the gate on pause; stop the business action on reject.' },
          { n: '04', t: 'Describe the audit trail.', d: 'Define the stage, person, and outcome a later reader would see.' },
        ]
          .map(
            (s) => `<div class="card-canvas p-6">
              <span class="font-mono text-xs text-terracotta font-medium">${s.n}</span>
              <h3 class="h3-card mt-2">${s.t}</h3>
              <p class="text-sm text-muted mt-2" style="line-height:1.6;">${s.d}</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- Section 7: What the concept describes -->
  <section class="section bg-canvas">
    <div class="container">
      <div class="grid-12" style="align-items:start;">
        <div class="col-5 space-y-4">
          <p class="eyebrow">Written scope</p>
          <h2 class="h2-section">A description you can read.</h2>
          <p class="lead">
            What exists is this website's account of six platform areas, a sample walkthrough, and the limits. There is no Operator application to open, configure, or hand to a team.
          </p>
          <p class="font-mono text-xs text-subtle">
            Listed items are described outputs of the concept, not files generated by an existing product.
          </p>
        </div>
        <div class="col-7 grid-2">
          ${[
            { n: 'Role map', d: 'Described output naming who owns each queue and which decisions stay with a person.' },
            { n: 'Stage list', d: 'Described sequence separating preparation stages from human approval gates.' },
            { n: 'Stage-advance note', d: 'Described rule stating what must happen before a task can leave a stage.' },
            { n: 'Task note list', d: 'Described structure for source notes and prior decisions attached to the workflow.' },
          ]
            .map(
              (item) => `<div class="card p-5">
                <span class="font-mono text-subtle" style="font-size:10px;text-transform:uppercase;">Described output</span>
                <h3 class="h3-card mt-1">${item.n}</h3>
                <p class="text-sm text-muted mt-2" style="line-height:1.6;">${item.d}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- Section 8: Sample walkthrough -->
  <section class="section bg-surface">
    <div class="container">
      <div class="card-canvas p-8 space-y-8">
        <div class="flex-between">
          <div style="max-width:42rem;" class="space-y-3">
            <span class="concept-badge bg-terracotta-soft text-terracotta">
              Illustrative scenario — not a real client engagement or reported result
            </span>
            <h2 class="h2-section">One task. Five stages. Two human gates.</h2>
            <p class="lead">
              A fictional internal approval, followed from submission to record. It shows where a person could approve, pause, or reject, and what the audit trail would describe.
            </p>
          </div>
          <a href="/walkthrough/" class="btn-primary">Read the sample walkthrough</a>
        </div>

        <div class="grid-5">
          ${[
            { n: 'Stage 1', t: 'Submit', k: 'Movement', g: false },
            { n: 'Stage 2', t: 'Prepare', k: 'Movement', g: false },
            { n: 'Stage 3', t: 'First human gate', k: 'Approve / Pause / Reject', g: true },
            { n: 'Stage 4', t: 'Second human gate', k: 'Approve / Pause / Reject', g: true },
            { n: 'Stage 5', t: 'Record', k: 'Audit trail', g: false },
          ]
            .map((s) =>
              s.g
                ? `<div class="panel-dark p-4" style="border-color:var(--terracotta);">
                    <span class="font-mono" style="font-size:10px;text-transform:uppercase;color:var(--terracotta-border);">${s.n}</span>
                    <p class="font-serif text-lg font-medium mt-1" style="color:#fff;">${s.t}</p>
                    <p class="font-mono text-xs mt-1" style="color:rgba(250,247,242,0.75);">${s.k}</p>
                  </div>`
                : `<div class="card p-4" style="box-shadow:none;">
                    <span class="font-mono text-subtle" style="font-size:10px;text-transform:uppercase;">${s.n}</span>
                    <p class="font-serif text-lg font-medium mt-1">${s.t}</p>
                    <p class="font-mono text-xs text-muted mt-1">${s.k}</p>
                  </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- Section 9: Use cases -->
  <section class="section bg-canvas">
    <div class="container">
      <div class="flex-between mb-10">
        <div>
          <p class="eyebrow mb-2">Intended situations</p>
          <h2 class="h2-section">Use cases the concept is designed for.</h2>
        </div>
        <a href="/use-cases/" class="text-sm font-medium text-terracotta">Explore use cases →</a>
      </div>
      <div class="grid-4">
        ${[
          { tag: 'Two-gate path', title: 'Internal approvals', desc: 'A request that should pass two people before anything changes.' },
          { tag: 'Release gate', title: 'Drafts a person must release', desc: 'Preparation can be assembled in the concept. The release stays at a human gate. Nothing here sends a draft.' },
          { tag: 'Pause authority', title: 'Handoffs that can be paused', desc: 'Work moving between teams, with a named person who can hold it.' },
          { tag: 'Readable record', title: 'Decisions that need a later audit', desc: 'A reviewer months later would need the path, not a recollection.' },
        ]
          .map(
            (u) => `<div class="card p-6">
              <span class="font-mono text-subtle" style="font-size:10px;text-transform:uppercase;">${u.tag}</span>
              <h3 class="h3-card mt-2">${u.title}</h3>
              <p class="text-sm text-muted mt-2" style="line-height:1.6;">${u.desc}</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- Section 10: Insights -->
  <section class="section bg-surface">
    <div class="container">
      <div class="flex-between mb-10">
        <div>
          <p class="eyebrow mb-2">Insights</p>
          <h2 class="h2-section">Notes on supervision, responsibility and records.</h2>
        </div>
        <a href="/insights/" class="text-sm font-medium text-terracotta">All notes →</a>
      </div>
      <div class="grid-2">
        <a href="/insights/supervision-means-a-person-can-pause-or-reject-the-task/" class="card-canvas p-8 block">
          <span class="font-mono text-subtle" style="font-size:11px;text-transform:uppercase;">Editorial note 01</span>
          <h3 class="h3-card mt-2" style="font-size:1.5rem;">Supervision means a person can pause or reject the task</h3>
          <p class="text-sm text-muted mt-3" style="line-height:1.65;">A supervised path names the human gate. It does not mean the software was watched in production.</p>
          <span class="text-sm font-medium text-terracotta mt-4 block">Read note →</span>
        </a>
        <a href="/insights/auditability-is-a-record-someone-can-read-later/" class="card-canvas p-8 block">
          <span class="font-mono text-subtle" style="font-size:11px;text-transform:uppercase;">Editorial note 02</span>
          <h3 class="h3-card mt-2" style="font-size:1.5rem;">Auditability is a record someone can read later</h3>
          <p class="text-sm text-muted mt-3" style="line-height:1.65;">An audit trail would show the stage, the person and the outcome. A diagram on a page is not that record.</p>
          <span class="text-sm font-medium text-terracotta mt-4 block">Read note →</span>
        </a>
      </div>
    </div>
  </section>

  ${renderCtaBand()}
  `;
}

export function renderPlatformOverviewPage() {
  return `
  <section class="bg-architectural-grid section-hero">
    <div class="container space-y-4">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Platform' }])}
      ${renderConceptBadge()}
      <h1 class="h1-page">Platform</h1>
      <p class="lead" style="max-width:42rem;">
        Each area below describes a product direction. None is a live feature, and nothing here promises a predetermined result.
      </p>
    </div>
  </section>
  <section class="section bg-surface">
    <div class="container">
      <div class="grid-3">
        ${PLATFORM_AREAS.map(
          (a, i) => `<a href="${a.href}" class="card-canvas p-6" style="display:flex;flex-direction:column;justify-content:space-between;gap:1.25rem;">
            <div class="space-y-2">
              <div class="flex-between">
                <span class="font-mono text-xs text-subtle">0${i + 1}</span>
                <span class="concept-badge" style="font-size:10px;"><span class="dot dot-terracotta"></span>${a.status}</span>
              </div>
              <h2 class="h3-card">${a.title}</h2>
              <p class="text-sm text-muted" style="line-height:1.6;">${a.shortDesc}</p>
            </div>
            ${renderPlatformDiagram(a.slug)}
            <div class="flex-between text-xs font-medium" style="padding-top:0.75rem;border-top:1px solid var(--surface-border);">
              <span>Open ${a.title.toLowerCase()}</span><span>→</span>
            </div>
          </a>`
        ).join('')}
      </div>
    </div>
  </section>
  ${renderCtaBand()}
  `;
}
