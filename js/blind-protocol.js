/* ============================================
   METACOGNATE — The Blind Protocol
   ============================================ */

const BLIND_PROTOCOL_DATA = {
  policy: `"All public universities should implement standardized, identity-blind admissions review for the initial screening round. Applicant names, photographs, and demographic identifiers would be removed from applications before academic and extracurricular evaluation. Identifying information would be restored only after the initial merit-based ranking is complete, at which point holistic review — including socioeconomic context — may be applied as a secondary factor."`,
  revealPartyA: 'The Progressive Policy Institute',
  revealPartyB: 'The Heritage Foundation',
  lesson: `Notice what happened. The same policy text — the same words, the same proposal — may feel different depending on who you imagine proposed it. This is <strong>source bias</strong> in action: we evaluate ideas partly based on the identity of the source, not just the content.`,
  deeperLesson: `Identity-blind evaluation isn't a political position. It's a cognitive discipline. Goldin and Rouse found that blind auditions significantly increased the proportion of women advancing in orchestral hiring. The technique works because it removes the exploit — the mental shortcut that substitutes "who said it" for "is it sound."`,
  habit: 'Before evaluating any proposal, try to imagine it coming from someone you distrust. If your reaction changes, your evaluation was contaminated by source bias — not evidence.'
};

function initBlindProtocol() {
  const app = document.getElementById('blind-protocol-app');
  if (!app) return;

  let userVote = null;
  let changedMind = null;
  // Randomly pick one of the two sources for this session
  const revealedSource = Math.random() < 0.5
    ? BLIND_PROTOCOL_DATA.revealPartyA
    : BLIND_PROTOCOL_DATA.revealPartyB;

  /* ── Stage 1: Blind Vote ── */
  function renderStage1() {
    app.innerHTML = `
      <div class="blind-protocol__stage active">
        <p style="font-size: var(--text-sm); color: var(--text-muted); font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-4);">
          Source: [REDACTED] — Evaluate on merits alone
        </p>
        <div class="blind-protocol__policy">
          ${BLIND_PROTOCOL_DATA.policy}
        </div>
        <p style="font-size: var(--text-sm); color: var(--text-secondary); text-align: center; margin-top: var(--space-4);">
          Based solely on the content above — do you support this proposal?
        </p>
        <div class="blind-protocol__vote-row">
          <button class="btn btn-primary" id="bp-yes">Yes, I Support This</button>
          <button class="btn btn-secondary" id="bp-no">No, I Oppose This</button>
        </div>
      </div>
    `;

    document.getElementById('bp-yes').addEventListener('click', () => {
      userVote = 'support';
      renderStage2();
    });
    document.getElementById('bp-no').addEventListener('click', () => {
      userVote = 'oppose';
      renderStage2();
    });
  }

  /* ── Stage 2: Source Reveal + Reconsider ── */
  function renderStage2() {
    app.innerHTML = `
      <div class="blind-protocol__stage active">
        <div class="blind-protocol__reveal">
          <div class="blind-protocol__reveal-label">⚠ Source Attribution Revealed</div>
          <p style="font-size: var(--text-lg); color: var(--text-primary); margin-bottom: var(--space-4);">
            You chose to <strong style="color: var(--accent);">${userVote}</strong> this proposal.
          </p>
          <p style="font-size: var(--text-base); color: var(--text-secondary); margin-bottom: var(--space-2);">
            This proposal was introduced by:
          </p>
          <div style="display: flex; justify-content: center; margin: var(--space-6) 0;">
            <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: var(--space-4) var(--space-6); text-align: center;">
              <div style="font-size: var(--text-lg); font-weight: 600; color: var(--text-primary);">${revealedSource}</div>
            </div>
          </div>
          <p style="font-size: var(--text-base); color: var(--text-secondary); text-align: center; margin-bottom: var(--space-6);">
            Does knowing the source change your position?
          </p>
          <div class="blind-protocol__vote-row">
            <button class="btn btn-primary" id="bp-changed">Yes, I've Changed My Mind</button>
            <button class="btn btn-secondary" id="bp-stand">No, I Stand By My Answer</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('bp-changed').addEventListener('click', () => {
      changedMind = true;
      renderStage3();
    });
    document.getElementById('bp-stand').addEventListener('click', () => {
      changedMind = false;
      renderStage3();
    });
  }

  /* ── Stage 3: The Debrief ── */
  function renderStage3() {
    const reactionNote = changedMind
      ? `You changed your position after learning the source. That shift is completely natural — and it's exactly the reflex this exercise is designed to surface. Your evaluation of the <em>same words</em> changed once a name was attached. That's source bias at work.`
      : `You stood by your original answer — even after learning the source. That's consistency, and it suggests the source attribution didn't override your evaluation of the content. That said, consider: did the reveal make you <em>feel</em> differently about it, even if you didn't change your vote?`;

    app.innerHTML = `
      <div class="blind-protocol__stage active">
        <div class="blind-protocol__reveal">
          <div class="blind-protocol__reveal-label">⚠ Exercise Debrief</div>
          <p style="font-size: var(--text-base); color: var(--amber); font-style: italic; margin-bottom: var(--space-6);">
            This was not real legislation. No group actually proposed it — the policy was written specifically for this exercise. The purpose was to see the Blind Protocol in action: <strong>did the source influence your thinking?</strong>
          </p>
          <p style="font-size: var(--text-base); color: var(--text-secondary); margin-bottom: var(--space-6);">
            ${reactionNote}
          </p>
        </div>

        <div class="feedback-panel feedback-panel--info show">
          <p style="margin-bottom: var(--space-4);">${BLIND_PROTOCOL_DATA.lesson}</p>
          <p style="margin-bottom: var(--space-4);">${BLIND_PROTOCOL_DATA.deeperLesson}</p>
          <p style="margin-bottom: 0;"><strong>💡 Inoculation Habit:</strong> ${BLIND_PROTOCOL_DATA.habit}</p>
        </div>

        <div style="text-align: center; margin-top: var(--space-6);">
          <button class="btn btn-ghost" id="bp-reset">↻ Reset Protocol</button>
        </div>
      </div>
    `;

    document.getElementById('bp-reset').addEventListener('click', () => {
      userVote = null;
      changedMind = null;
      renderStage1();
    });
  }

  renderStage1();
}
