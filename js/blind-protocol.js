/* ============================================
   METACOGNATE — The Blind Protocol
   ============================================ */

const BLIND_PROTOCOL_DATA = {
  policy: `"All public universities should implement standardized, identity-blind admissions review for the initial screening round. Applicant names, photographs, and demographic identifiers would be removed from applications before academic and extracurricular evaluation. Identifying information would be restored only after the initial merit-based ranking is complete, at which point holistic review — including socioeconomic context — may be applied as a secondary factor."`,
  revealPartyA: 'The Progressive Policy Institute',
  revealPartyB: 'The Heritage Foundation',
  lesson: `Notice what happened. The same policy text — the same words, the same proposal — may feel different depending on who you imagine proposed it. This is <strong>source bias</strong> in action: we evaluate ideas partly based on the identity of the source, not just the content.`,
  deeperLesson: `Identity-blind evaluation isn't a political position — it's a cognitive discipline. When orchestras started auditioning musicians from behind a screen, the share of women advancing rose sharply (Goldin &amp; Rouse, 2000). Blinding works because it removes the exploit: the shortcut that substitutes "who said it" for "is it sound."`,
  habit: 'Before evaluating any proposal, try to imagine it coming from someone you distrust. If your reaction changes, your evaluation was contaminated by source bias — not evidence.'
};

function initBlindProtocol() {
  const app = document.getElementById('blind-protocol-app');
  if (!app) return;

  let userVote = null;
  let changedMind = null;
  // Coin-flip the attribution for the first run; every reset flips to the other
  // org so a replay always shows the mirror version.
  let sourceIsA = Math.random() < 0.5;

  function revealedSource() {
    return sourceIsA ? BLIND_PROTOCOL_DATA.revealPartyA : BLIND_PROTOCOL_DATA.revealPartyB;
  }
  function otherSource() {
    return sourceIsA ? BLIND_PROTOCOL_DATA.revealPartyB : BLIND_PROTOCOL_DATA.revealPartyA;
  }

  /* ── Stage 1: Blind Vote ── */
  function renderStage1() {
    app.innerHTML = `
      <div class="blind-protocol__stage">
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

    const yesBtn = document.getElementById('bp-yes');
    const noBtn = document.getElementById('bp-no');
    yesBtn.addEventListener('click', () => {
      yesBtn.disabled = noBtn.disabled = true; // guard against double-click during re-render
      userVote = 'support';
      renderStage2();
    });
    noBtn.addEventListener('click', () => {
      yesBtn.disabled = noBtn.disabled = true;
      userVote = 'oppose';
      renderStage2();
    });
  }

  /* ── Stage 2: Source Reveal + Reconsider ── */
  function renderStage2() {
    app.innerHTML = `
      <div class="blind-protocol__stage">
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
              <div style="font-size: var(--text-lg); font-weight: 600; color: var(--text-primary);">${revealedSource()}</div>
              <div style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono); margin-top: var(--space-2);">// attribution simulated for this exercise</div>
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

    const changedBtn = document.getElementById('bp-changed');
    const standBtn = document.getElementById('bp-stand');
    changedBtn.addEventListener('click', () => {
      changedBtn.disabled = standBtn.disabled = true;
      changedMind = true;
      renderStage3();
    });
    standBtn.addEventListener('click', () => {
      changedBtn.disabled = standBtn.disabled = true;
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
      <div class="blind-protocol__stage">
        <div class="blind-protocol__reveal">
          <div class="blind-protocol__reveal-label">⚠ Exercise Debrief</div>
          <p style="font-size: var(--text-base); color: var(--amber); font-style: italic; margin-bottom: var(--space-6);">
            This was not real legislation. No group actually proposed it — the policy was written specifically for this exercise. The purpose was to see the Blind Protocol in action: <strong>did the source influence your thinking?</strong>
          </p>
          <p style="font-size: var(--text-base); color: var(--text-secondary); margin-bottom: var(--space-6);">
            ${reactionNote}
          </p>
          <p style="font-size: var(--text-base); color: var(--text-secondary); margin-bottom: var(--space-6);">
            One more thing: the attribution was randomized. Other visitors saw this exact proposal introduced by
            <strong>${otherSource()}</strong>. Same words — different jersey.
          </p>
        </div>

        <div class="feedback-panel feedback-panel--info show">
          <p style="margin-bottom: var(--space-4);">${BLIND_PROTOCOL_DATA.lesson}</p>
          <p style="margin-bottom: var(--space-4);">${BLIND_PROTOCOL_DATA.deeperLesson}</p>
          <p style="margin-bottom: 0;"><strong>💡 The portable version:</strong> ${BLIND_PROTOCOL_DATA.habit}</p>
        </div>

        <div style="text-align: center; margin-top: var(--space-6);">
          <button class="btn btn-ghost" id="bp-reset">↻ Run It Again — Other Jersey</button>
        </div>
      </div>
    `;

    document.getElementById('bp-reset').addEventListener('click', () => {
      userVote = null;
      changedMind = null;
      sourceIsA = !sourceIsA; // replay reveals the other organization
      renderStage1();
    });
  }

  renderStage1();
}
