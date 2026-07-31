/* ============================================
   METACOGNATE — Simulation 2: Debate Decoder
   ============================================ */

// Ordered easy → hard: the warm-up is a crowd-count, the finale is a shape-shifter.
const DEBATE_QUESTIONS = [
  {
    id: 'q1',
    statement: '"Over 2 million people have already signed our petition. The momentum is undeniable — join the movement now."',
    speaker: 'Online petition campaign email',
    choices: [
      { label: 'Availability Heuristic', correct: false, whyNot: 'Availability is about vivid examples distorting your sense of likelihood. Nothing here leans on a memorable story — just a big number.' },
      { label: 'Social Proof', correct: true },
      { label: 'Foot-in-the-Door', correct: false, whyNot: 'Foot-in-the-door needs a small ask that escalates later. This is one big ask, propped up by a crowd.' }
    ],
    explanation: 'This one is <strong>Social Proof</strong>. The argument isn\'t about the petition\'s merits — it\'s about how many other people have signed. The number substitutes for reasoning: "2 million people can\'t be wrong." But 2 million people can be uninformed, emotionally responding, or simply following each other.',
    habit: 'Subtract the crowd and re-read the pitch. If the number is the reason, it\'s not a reason.'
  },
  {
    id: 'q2',
    statement: '"You can\'t trust anything Dr. Rivera says about climate policy — she donated $500 to a political campaign last year."',
    speaker: 'Political commentator on a news panel',
    choices: [
      { label: 'Straw Man', correct: false, whyNot: 'A straw man distorts the argument and attacks the distortion. Here nobody touched her argument at all — they went straight for her.' },
      { label: 'Ad Hominem', correct: true },
      { label: 'False Dichotomy', correct: false, whyNot: 'No forced either/or here — no options are on the table at all, just an attack on the speaker.' }
    ],
    explanation: 'A textbook <strong>Ad Hominem</strong>. Instead of addressing Dr. Rivera\'s actual arguments about climate policy, the commentator attacks her credibility based on an unrelated personal action. A $500 donation tells us nothing about the validity of her scientific analysis.',
    habit: 'Evaluate arguments based on the evidence presented, not the biography of the presenter. Ask: is the claim wrong, or is the person inconvenient?'
  },
  {
    id: 'q3',
    statement: '"Either we ban all social media for minors, or we accept that an entire generation will be psychologically damaged."',
    speaker: 'Advocacy group press release',
    choices: [
      { label: 'False Dichotomy', correct: true },
      { label: 'Authority Bias', correct: false, whyNot: 'No credentials or titles are doing the work here — the trap is the either/or, not an expert\'s say-so.' },
      { label: 'Motte & Bailey', correct: false, whyNot: 'A motte-and-bailey needs two versions of a claim, one bold and one safe. This is a single claim with the middle options deleted.' }
    ],
    explanation: '<strong>False Dichotomy</strong> — the statement presents only two extreme options, total ban or total harm, while ignoring numerous middle-ground approaches: age verification, platform design regulations, digital literacy education, parental tools, or algorithmic restrictions.',
    habit: 'When given only two options, ask: what\'s C, D, and E? Reality almost never comes in binary.'
  },
  {
    id: 'q4',
    statement: '"Those who oppose this infrastructure bill clearly don\'t care about the thousands of people who will die on crumbling bridges."',
    speaker: 'Elected official during floor debate',
    choices: [
      { label: 'Straw Man', correct: true },
      { label: 'Social Proof', correct: false, whyNot: 'Nobody\'s citing a crowd. The move here is misrepresenting what opponents believe, then attacking the misrepresentation.' },
      { label: 'Framing Effect', correct: false, whyNot: 'Framing shades how the same facts feel. This goes further — it swaps the opponents\' actual position for an invented one.' }
    ],
    explanation: 'The <strong>Straw Man</strong> at work. Opponents may have concerns about cost, implementation, corruption, alternative approaches, or specific provisions — none of which equate to "not caring about deaths." The speaker replaces the real objection with an absurd caricature, then attacks the caricature.',
    habit: 'Quote-check the caricature. The distorted version is always easier to beat — that\'s why it got built.'
  },
  {
    id: 'q5',
    statement: '"We\'re just saying people should think critically about what they read online." <em>(said after publishing an article titled "Everything Mainstream Media Tells You Is a Lie")</em>',
    speaker: 'Alternative media outlet editor',
    choices: [
      { label: 'Ad Hominem', correct: false, whyNot: 'Nobody\'s attacking a person — the editor is defending a claim by quietly swapping it for a safer one.' },
      { label: 'Framing Effect', correct: false, whyNot: 'Close — but framing recasts one claim. This is two different claims wearing the same outfit, swapped when challenged.' },
      { label: 'Motte & Bailey', correct: true }
    ],
    explanation: 'This is a <strong>Motte & Bailey</strong> — the hardest one on the card. The bold claim (bailey) is "everything mainstream media tells you is a lie" — a sweeping, indefensible assertion. When challenged, the editor retreats to "we\'re just encouraging critical thinking" (motte) — a position no one disagrees with. The audience remembers the bold version.',
    habit: 'Hold the speaker to the bold version. If they\'ll only defend the modest one, the bold one was never earned.'
  }
];

// Fisher-Yates shuffle
function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function initDebateSim() {
  const container = document.getElementById('debate-sim');
  if (!container) return;

  let currentQuestion = 0;
  let score = 0;

  // After a long explanation, the next render starts below the fold —
  // bring the top of the section back on screen.
  function scrollToTop() {
    const section = document.getElementById('sim-debate') || container;
    section.scrollIntoView({ behavior: window.REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  }

  function renderQuestion(idx) {
    if (idx >= DEBATE_QUESTIONS.length) {
      renderSummary();
      return;
    }

    const q = DEBATE_QUESTIONS[idx];
    const shuffledChoices = shuffleArray(q.choices);

    container.innerHTML = `
      <div class="sim-container__header">
        <h3 class="sim-container__title">📋 Statement ${idx + 1} of ${DEBATE_QUESTIONS.length}</h3>
      </div>
      <div class="progress-bar">
        <span id="debate-score">${score} correct so far</span>
        <div class="progress-bar__track">
          <div class="progress-bar__fill" id="debate-progress" style="width: ${(idx / DEBATE_QUESTIONS.length) * 100}%"></div>
        </div>
      </div>
      <blockquote style="margin: var(--space-6) 0; font-size: var(--text-lg); line-height: var(--leading-relaxed); font-style: normal; color: var(--text-primary);">
        ${q.statement}
      </blockquote>
      <p style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono); margin-bottom: var(--space-4);">
        — ${q.speaker}
      </p>
      <p style="font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-2);">
        <strong>What rhetorical tactic is at work here?</strong>
      </p>
      <div class="choice-grid" id="debate-choices">
        ${shuffledChoices.map((c, i) => `
          <button class="choice-btn" data-idx="${i}" data-correct="${c.correct}">${c.label}</button>
        `).join('')}
      </div>
      <div class="feedback-panel" id="debate-feedback" aria-live="polite"></div>
    `;

    const choiceGrid = document.getElementById('debate-choices');
    const feedbackEl = document.getElementById('debate-feedback');
    const scoreEl = document.getElementById('debate-score');
    const progressEl = document.getElementById('debate-progress');

    choiceGrid.addEventListener('click', e => {
      const btn = e.target.closest('.choice-btn');
      if (!btn || btn.disabled) return;

      const picked = shuffledChoices[Number(btn.dataset.idx)];
      const isCorrect = btn.dataset.correct === 'true';

      // Disable all buttons
      choiceGrid.querySelectorAll('.choice-btn').forEach(b => {
        b.disabled = true;
        if (b.dataset.correct === 'true') b.classList.add('correct');
      });

      if (isCorrect) {
        score++;
        btn.classList.add('correct');
        feedbackEl.className = 'feedback-panel feedback-panel--correct show';
        feedbackEl.innerHTML = `
          <strong>✓ Correct!</strong><br><br>
          ${q.explanation}<br><br>
          <strong>Habit:</strong> ${q.habit}
        `;
      } else {
        btn.classList.add('incorrect');
        feedbackEl.className = 'feedback-panel feedback-panel--incorrect show';
        feedbackEl.innerHTML = `
          <strong>✗ Not quite.</strong><br><br>
          <strong>Why not ${picked.label}?</strong> ${picked.whyNot}<br><br>
          ${q.explanation}<br><br>
          <strong>Habit:</strong> ${q.habit}
        `;
      }

      // Keep the score readout honest the moment the answer lands
      scoreEl.textContent = `${score} correct so far`;
      progressEl.style.width = `${((idx + 1) / DEBATE_QUESTIONS.length) * 100}%`;

      // Next button
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn btn-ghost';
      nextBtn.style.marginTop = 'var(--space-4)';
      nextBtn.textContent = idx < DEBATE_QUESTIONS.length - 1 ? 'Next Statement ▸' : 'View Results ▸';
      nextBtn.addEventListener('click', () => {
        nextBtn.disabled = true; // guard against double-click during synchronous re-render
        currentQuestion++;
        renderQuestion(currentQuestion);
        scrollToTop();
      });
      feedbackEl.appendChild(nextBtn);
    });
  }

  function renderSummary() {
    container.innerHTML = `
      <div class="sim-container__header">
        <h3 class="sim-container__title">📊 Debrief</h3>
      </div>
      <p style="font-size: var(--text-lg); color: var(--text-primary); margin-bottom: var(--space-4);">
        You identified <strong style="color: var(--accent);">${score} out of ${DEBATE_QUESTIONS.length}</strong> rhetorical tactics correctly.
      </p>
      <p style="font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-6);">
        ${score === DEBATE_QUESTIONS.length
        ? 'Perfect score. You\'re recognizing these patterns with precision. The next challenge is spotting them in real-time — when you\'re emotionally engaged and the stakes feel personal.'
        : score >= 4
          ? 'Strong performance. The ones you missed are the most important to review — they\'re the patterns most likely to slip past your defenses in the wild.'
          : 'These tactics are designed to be invisible. The fact that you\'re here learning to identify them puts you ahead of most people. Review the Archives for deeper explanations of each tactic.'}
      </p>
      <div class="feedback-panel feedback-panel--info show">
        <strong>Key Takeaway:</strong> Every statement in this round sounded confident, fluent, and quotable — that's the delivery doing the persuading. Confidence is a performance metric, not a truth metric. The tell is never in how sure the speaker sounds.
      </div>
      <div style="margin-top: var(--space-6); text-align: center;">
        <button class="btn btn-ghost" id="debate-restart">↻ Try Again</button>
      </div>
    `;

    document.getElementById('debate-restart').addEventListener('click', () => {
      currentQuestion = 0;
      score = 0;
      renderQuestion(0);
      scrollToTop();
    });
  }

  renderQuestion(0);
}
