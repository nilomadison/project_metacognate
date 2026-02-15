/* ============================================
   METACOGNATE — The Blind Protocol
   ============================================ */

const BLIND_PROTOCOL_DATA = {
    policy: `"All public universities should implement standardized, identity-blind admissions review for the initial screening round. Applicant names, photographs, and demographic identifiers would be removed from applications before academic and extracurricular evaluation. Identifying information would be restored only after the initial merit-based ranking is complete, at which point holistic review — including socioeconomic context — may be applied as a secondary factor."`,
    revealPartyA: 'The Progressive Policy Institute',
    revealPartyB: 'The Heritage Foundation',
    lesson: `Notice what happened. The same policy text — the same words, the same proposal — may feel different depending on who you imagine proposed it. This is <strong>source bias</strong> in action: we evaluate ideas partly based on the identity of the source, not just the content.`,
    deeperLesson: `Identity-blind evaluation isn't a political position. It's a cognitive discipline. Goldin and Rouse demonstrated that blind auditions increased women's selection in orchestras by 25–46%. The technique works because it removes the exploit — the mental shortcut that substitutes "who said it" for "is it sound."`,
    habit: 'Before evaluating any proposal, try to imagine it coming from someone you distrust. If your reaction changes, your evaluation was contaminated by source bias — not evidence.'
};

function initBlindProtocol() {
    const app = document.getElementById('blind-protocol-app');
    if (!app) return;

    let userVote = null;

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

    function renderStage2() {
        app.innerHTML = `
      <div class="blind-protocol__stage active">
        <div class="blind-protocol__reveal">
          <div class="blind-protocol__reveal-label">⚠ Source Attribution Revealed</div>
          <p style="font-size: var(--text-lg); color: var(--text-primary); margin-bottom: var(--space-6);">
            You chose to <strong style="color: var(--accent);">${userVote}</strong> this proposal.
          </p>
          <p style="font-size: var(--text-base); color: var(--text-secondary); margin-bottom: var(--space-2);">
            This proposal was attributed to:
          </p>
          <div style="display: flex; justify-content: center; gap: var(--space-6); margin: var(--space-6) 0; flex-wrap: wrap;">
            <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: var(--space-4) var(--space-6); text-align: center;">
              <div style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2);">Scenario A</div>
              <div style="font-size: var(--text-base); font-weight: 600; color: var(--text-primary);">${BLIND_PROTOCOL_DATA.revealPartyA}</div>
            </div>
            <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: var(--space-4) var(--space-6); text-align: center;">
              <div style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2);">Scenario B</div>
              <div style="font-size: var(--text-base); font-weight: 600; color: var(--text-primary);">${BLIND_PROTOCOL_DATA.revealPartyB}</div>
            </div>
          </div>
          <p style="font-size: var(--text-sm); color: var(--amber); font-style: italic; margin-bottom: var(--space-6);">
            In reality, neither wrote it. The proposal was generated specifically for this exercise. The question isn't who wrote it — it's whether knowing the source would have changed your response.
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
            renderStage1();
        });
    }

    renderStage1();
}
