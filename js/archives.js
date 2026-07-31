/* ============================================
   METACOGNATE — Archives Data & Rendering
   ============================================ */

// Shared motion-preference flag (this file loads first, so every module can read it)
window.REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ARCHIVE_DATA = [
  {
    id: 'illusory-truth',
    name: 'Illusory Truth Effect',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'Repeat something enough and people start to believe it — even if they initially knew it was false. The Illusory Truth Effect exploits a simple cognitive shortcut: processing fluency. When a claim feels familiar, your brain interprets that fluency as a signal of accuracy. You\'ve heard it before, so it "feels" right.',
    mechanism: 'Your brain tags familiar information as more credible because repeated exposure reduces the cognitive effort needed to process it. This "ease of processing" gets misread as truth. Advertisers, propagandists, and algorithm-driven feeds all exploit this — not by proving claims, but by repeating them until the friction disappears.',
    examples: [
      'Political slogans repeated across rallies, ads, and social media until they become unchallengeable axioms.',
      'Brand taglines that feel like facts: "the ultimate driving machine," "breakfast is the most important meal of the day."',
      'Misinformation that persists in memory even after debunking, because the original claim was seen more often than the correction.'
    ],
    habit: 'Familiarity is not evidence — it\'s just mileage. When a claim "feels true," check whether you\'ve ever seen it demonstrated, or just seen it repeated.',
    relatedIds: ['framing-effect', 'availability-heuristic', 'social-proof'],
    pioneer: 'In 1977, Hasher, Goldstein, and Toppino ran the experiment advertisers were already betting on: show people the same statements enough times, and the statements start rating as true. Repetition alone — zero new evidence — moved the needle. Which explains a lot about cable news, now that you think about it.'
  },
  {
    id: 'framing-effect',
    name: 'Framing Effect',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'The same information, presented differently, leads to different decisions. A "95% survival rate" feels reassuring; a "5% mortality rate" feels alarming — though they\'re identical. Framing doesn\'t change the facts. It changes which part of your brain processes them.',
    mechanism: 'Frames activate different mental associations and emotional responses. Positive frames engage approach-oriented thinking; negative frames engage threat-avoidance systems. By choosing the frame, a skilled persuader chooses which cognitive pathway you use — before you\'ve even begun to think critically.',
    examples: [
      'News headlines that say "unemployment falls to 4%" vs. "96% of workers employed" — same data, different emotional impact.',
      'Food labels reading "90% fat-free" instead of "10% fat."',
      'Political debates that frame immigration as either "border security" or "family reunification" — directing your evaluation before you see any data.'
    ],
    habit: 'Reframe every claim in its opposite terms. If the argument only works in one frame, the frame is doing the persuading — not the evidence.',
    relatedIds: ['illusory-truth', 'false-dichotomy', 'straw-man'],
    pioneer: 'Daniel Kahneman and Amos Tversky weren\'t just academics — they were the first people to draw a map of your brain\'s blind spots and publish it for everyone to see. Their Prospect Theory work (1979) proved that the way information is packaged fundamentally rewires how humans choose. It\'s the reason "90% fat-free" and "10% fat" feel like different products. Metacognates everywhere owe them a debt — and also an apology for ruining grocery shopping.'
  },
  {
    id: 'availability-heuristic',
    name: 'Availability Heuristic',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'We judge how likely something is based on how easily examples come to mind — not on actual statistics. If you can vividly recall shark attacks but not car accidents, sharks feel more dangerous, even though cars are thousands of times deadlier.',
    mechanism: 'The brain uses memory retrieval speed as a proxy for probability. Vivid, emotional, or recent events are recalled faster, so they feel more common. News media, social feeds, and political rhetoric all exploit this by flooding you with dramatic examples of rare events.',
    examples: [
      'Fear of flying after seeing plane crash coverage, despite driving being far more dangerous per mile.',
      'Believing crime is rising because the news covers violent incidents constantly, even when crime rates are declining.',
      'Overestimating the risk of rare diseases after a friend\'s diagnosis or a viral social media post.'
    ],
    habit: 'Vivid stories are not statistics. Before deciding something is common or dangerous, go find the boring number — the base rate — and let it outvote the anecdote.',
    relatedIds: ['illusory-truth', 'social-proof'],
    pioneer: 'Tversky and Kahneman struck again in 1973, this time naming one of the sneakiest tricks your brain plays on itself. They proved that humans systematically confuse "easy to recall" with "likely to occur." The implication is wild: whoever controls the stories you remember controls your perception of how the world works. Which is why you think shark attacks are common and vending machine deaths are rare. (They\'re actually pretty close.)'
  },
  {
    id: 'authority-bias',
    name: 'Authority Bias',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'We tend to attribute greater accuracy to the opinion of authority figures — and follow their instructions — even when doing so contradicts our own judgment or evidence. Titles, uniforms, and confident posture can override critical evaluation.',
    mechanism: 'Authority compliance is a deep social adaptation. In environments where expertise genuinely correlates with accuracy, deferring to authorities is efficient. The exploit occurs when authority cues (credentials, tone, appearance) are present without actual expertise — or when genuine experts speak outside their domain.',
    examples: [
      'Celebrity endorsements for health products they have no qualifications to evaluate.',
      '"9 out of 10 dentists recommend" — a statistical frame designed to invoke anonymous professional authority.',
      'Political commentators treated as policy experts because they speak with institutional confidence.'
    ],
    habit: 'Match the credential to the claim. A cardiologist on heart disease is an expert; a cardiologist on cryptocurrency is a person with opinions. Expertise doesn\'t transfer — only the confidence does.',
    relatedIds: ['social-proof', 'ad-hominem', 'foot-in-door'],
    pioneer: 'Stanley Milgram\'s 1963 experiments remain some of the most unsettling research ever conducted. He demonstrated that ordinary, moral people would override their own conscience when instructed by a figure in a lab coat. You don\'t need a conspiracy to get compliance — you just need the right uniform and a clipboard. Your doctor, incidentally, has both.'
  },
  {
    id: 'social-proof',
    name: 'Social Proof',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'When uncertain about what to do, we look to others for guidance — and assume the popular choice is the correct one. Social proof is the engine behind trends, viral content, herd behavior, and manufactured consensus.',
    mechanism: 'Social proof is an information shortcut: if many people are doing something, it\'s probably safe or correct. This works well in genuinely uncertain situations. It becomes an exploit when popularity is engineered (fake reviews, bot accounts, manufactured trending), or when the crowd is just as uninformed as you are.',
    examples: [
      '"Join 10 million users" on a signup page — the number is the argument.',
      'Laugh tracks in sitcoms literally telling you when to find something funny.',
      'Astroturfing campaigns that manufacture grassroots support, making a fringe position look mainstream.'
    ],
    habit: 'A big number tells you what people are doing, never why. Treat "everyone\'s doing it" as a fact about marketing reach, not a fact about the product.',
    relatedIds: ['authority-bias', 'illusory-truth', 'scarcity-urgency'],
    pioneer: 'Solomon Asch\'s 1951 conformity experiments put one real subject in a room full of actors giving obviously wrong answers about the length of a line — and watched people override their own eyesight to match the group. Nobody had to convince them they were wrong. Feeling alone in being right was enough. Think about that next time you\'re scrolling through comment sections.'
  },
  {
    id: 'scarcity-urgency',
    name: 'Scarcity & Urgency',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'When something appears scarce or time-limited, our desire for it increases — often dramatically. "Only 2 left!" and "Offer ends tonight!" bypass rational evaluation by activating loss aversion: the fear of missing out overrides the question of whether you wanted the thing at all.',
    mechanism: 'Scarcity signals trigger a competitive acquisition mindset rooted in evolutionary resource competition. Urgency compresses your decision window, preventing the deliberate evaluation that might lead you to say no. Together, they create artificial decision pressure.',
    examples: [
      'Countdown timers on e-commerce sites that reset after they expire.',
      '"Limited edition" products manufactured in quantities sufficient to meet all demand.',
      '"Act now before this opportunity disappears" in sales calls, political fundraising, and influencer marketing.'
    ],
    habit: 'When you feel urgency to act, ask: would I still want this if it were available forever? The time pressure is almost always artificial.',
    relatedIds: ['foot-in-door', 'social-proof', 'availability-heuristic', 'framing-effect'],
    pioneer: 'Robert Cialdini went full undercover journalist. He infiltrated car dealerships, sales floors, fundraising outfits, and telemarketing operations to reverse-engineer persuasion from the inside. His 1984 book "Influence" identified scarcity as one of six core persuasion principles — essentially publishing the playbook that every marketer uses. If you\'ve ever panic-bought something because the timer said 02:47:31, you\'ve met his research firsthand.'
  },
  {
    id: 'foot-in-door',
    name: 'Foot-in-the-Door',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'Agree to something small, and you\'re significantly more likely to agree to something large later. This exploit leverages your desire for self-consistency: once you\'ve said yes, your brain works to justify continuing to say yes.',
    mechanism: 'After complying with a small request, your self-image shifts: "I\'m the kind of person who does this." Future, larger requests that align with that identity face less resistance — because refusing would create cognitive dissonance. The initial commitment is the foot; the real ask comes later.',
    examples: [
      'Free trial → paid subscription → premium tier. Each step feels like a natural continuation.',
      'Petition signing → donation request → volunteer recruitment. NGOs and campaigns use escalating commitment deliberately.',
      'Cookie consent banners that first ask you to "accept necessary cookies," then expand to full tracking.'
    ],
    habit: 'Treat every escalating request as request number one. Your earlier yes was a fact, not a promise — you\'re allowed to renegotiate from zero.',
    relatedIds: ['scarcity-urgency', 'authority-bias', 'learned-helplessness'],
    pioneer: 'Freedman and Fraser ran their landmark experiment in 1966, proving what every subscription service already knew: get someone to say yes to something trivial, and you\'ve already started rewriting their self-image. The small "yes" isn\'t the goal — it\'s the setup for the larger compliance that follows. This is why free trials exist. Nobody has ever given you anything for free out of pure generosity. (Sorry.)'
  },
  {
    id: 'learned-helplessness',
    name: 'Learned Helplessness & Sludge',
    tags: ['cognitive-bias', 'active-exploit'],
    explanation: 'When the process of exercising a right or making a change is made deliberately difficult, many people simply stop trying. "Sludge" is the administrative friction designed to exhaust your motivation — cancellation flows, buried settings, endless phone menus.',
    mechanism: 'Learned helplessness was first observed in organisms that stopped attempting to escape negative conditions after repeated failure. In modern UX and institutional design, the same principle is applied intentionally: make opting out so frustrating that people default to staying in. It\'s not that you can\'t leave — it\'s that the cost of leaving exceeds most people\'s patience.',
    examples: [
      'Subscription cancellation requiring a phone call during business hours, after navigating six menu options.',
      'Government benefit applications with complex forms, missing guidance, and frequent resets.',
      '"Unsubscribe" email links that open a preference center with 47 toggle switches instead of a single opt-out.'
    ],
    habit: 'When you feel "it\'s not worth the effort to change this," recognize that feeling as a design outcome — not a personal failing. The friction is intentional.',
    relatedIds: ['foot-in-door', 'scarcity-urgency'],
    pioneer: 'Martin Seligman and Steven Maier\'s 1967 experiments uncovered something that every cable company cancellation department already uses. They showed that organisms subjected to inescapable negative conditions eventually stop trying to escape — even when the door opens. The modern application is everywhere: design the exit to be painful enough, and most people will stay in the cage voluntarily. Somewhere, a cancellation phone tree is playing hold music and counting on exactly that.'
  },
  {
    id: 'straw-man',
    name: 'Straw Man Fallacy',
    tags: ['rhetorical-tactic'],
    explanation: 'Misrepresenting someone\'s argument to make it easier to attack. Instead of engaging the actual position, the opponent constructs a weaker, distorted version — the "straw man" — and demolishes that instead. The audience may not notice the substitution.',
    mechanism: 'Straw manning works because most people evaluate arguments as narrative sequences, not logical structures. If the rebuttal sounds confident and the "opponent" appears soundly defeated, the audience rarely checks whether the original position was accurately represented.',
    examples: [
      '"They want to defund the police — they want complete anarchy!" (vs. proposals to reallocate specific budget lines.)',
      '"Environmentalists want us all to live in caves." (vs. proposals for sustainable energy transition.)',
      'Taking an opponent\'s nuanced statement, removing all hedging and context, then attacking the absolute version.'
    ],
    habit: 'Before accepting a rebuttal, verify: is this person responding to what was actually said, or to their version of it? Steelman the original argument first.',
    relatedIds: ['ad-hominem', 'false-dichotomy', 'motte-bailey'],
    pioneer: 'This exploit has been in the persuasion toolkit since antiquity. Aristotle documented it in "Sophistical Refutations" — a text that reads, in retrospect, like one of the earliest field guides for spotting rhetorical nonsense. The tactic has survived millennia because it works on audiences of every era: defeat the argument they didn\'t make, and the crowd cheers anyway. Every Metacognate has sat through a debate muttering "that\'s not what they said" at their TV.'
  },
  {
    id: 'false-dichotomy',
    name: 'False Dichotomy',
    tags: ['rhetorical-tactic'],
    explanation: 'Presenting only two options when more exist. "You\'re either with us or against us." False dichotomies compress the decision space to force a choice the audience might not make if they saw the full range of possibilities.',
    mechanism: 'Binary framing is cognitively easy — two options require minimal evaluation. By eliminating middle positions, compromises, and alternative paths, the false dichotomy funnels you into a pre-selected choice. It\'s especially effective in emotionally charged contexts where nuance feels like indecision.',
    examples: [
      '"You either support this bill or you support the problem it addresses."',
      '"If you\'re not part of the solution, you\'re part of the problem."',
      'Tech platforms framing privacy settings as "personalized experience" vs. "limited functionality" — hiding the option for privacy without penalty.'
    ],
    habit: 'Two options means someone trimmed the menu. Look for what got cut — the compromise, the "neither," the "not yet." The missing option is usually the reasonable one.',
    relatedIds: ['straw-man', 'framing-effect', 'motte-bailey'],
    pioneer: 'Formally classified in classical logic, the false dichotomy is one of the most reliable persuasion tools precisely because of its simplicity. Two options is all the mind wants to handle under pressure. The counter-move is equally simple: always ask what\'s missing from the menu. It\'s embarrassing how often the answer is "a perfectly reasonable middle ground that nobody mentioned."'
  },
  {
    id: 'motte-bailey',
    name: 'Motte & Bailey',
    tags: ['rhetorical-tactic'],
    explanation: 'Making a bold, controversial claim (the "bailey"), then retreating to a safe, uncontroversial claim (the "motte") when challenged — then acting as if the bold claim was never actually the point. The trick is that the audience remembers the bold version.',
    mechanism: 'The motte (a defensible fortress) and bailey (the desired but exposed territory) represent two versions of the same position. The speaker advocates for the extreme version until pressed, then retreats to a truism. Once the challenge passes, they return to the extreme claim. This makes the position seem simultaneously ambitious and unassailable.',
    examples: [
      'Claiming "we need revolutionary change" (bailey), then retreating to "I\'m just saying we should be open to improvement" (motte) when challenged.',
      'A brand claiming their product "changes lives" (bailey), then defending with "we just mean it\'s helpful" (motte) when called out for overclaiming.',
      'Pundits making inflammatory predictions, then claiming they were "just asking questions" when the predictions fail.'
    ],
    habit: 'Pin down the actual claim. Ask: "Are you defending the strong version or the weak version? Because those are different arguments." Hold them to the bailey.',
    relatedIds: ['straw-man', 'false-dichotomy', 'ad-hominem'],
    pioneer: 'Philosopher Nicholas Shackel gave this exploit a name in 2005, borrowing from medieval castle architecture — though the pattern itself is as old as arguing. The motte-and-bailey is the rhetorical equivalent of a shape-shifter: the claim changes form the moment you try to pin it down, making it maddeningly difficult to challenge in real time. It\'s the favorite move of anyone who has ever said "I was just asking questions."'
  },
  {
    id: 'ad-hominem',
    name: 'Ad Hominem',
    tags: ['rhetorical-tactic'],
    explanation: 'Attacking the person making the argument instead of the argument itself. "You only think that because you\'re a [label]." If the attack on the speaker substitutes for addressing their actual evidence or reasoning, it\'s ad hominem.',
    mechanism: 'Ad hominem exploits a cognitive shortcut: if the source seems unreliable, we discount the information without evaluating it. This is sometimes valid (credibility matters), but becomes a fallacy when personal attacks replace substantive engagement. It\'s one of the most versatile rhetorical tools because it works on audiences of all intelligence levels.',
    examples: [
      'Dismissing a scientist\'s findings by pointing out their political donations.',
      '"Of course Big Pharma\'s study shows their drug works" — without actually examining the study methodology.',
      'A debate opponent attacking their rival\'s education, appearance, or personal life instead of their policy positions.'
    ],
    habit: 'Separate the claim from the claimant. Evaluate the evidence as if it arrived anonymously. If the argument is bad, you should be able to explain why without mentioning who made it.',
    relatedIds: ['straw-man', 'authority-bias', 'motte-bailey'],
    pioneer: 'Classified since Aristotle and deployed continuously ever since, ad hominem remains the go-to move when the evidence isn\'t on your side. Why dismantle an argument when you can dismantle the person? The Blind Protocol training module on this site is a direct counter-tool — it forces you to evaluate ideas stripped of identity, neutralizing the ad hominem impulse at its root. It\'s harder than it sounds. That\'s rather the point.'
  }
];

// Tag display config
const TAG_CONFIG = {
  'cognitive-bias': { label: 'Cognitive Bias', cssClass: 'tag--bias' },
  'active-exploit': { label: 'Active Exploit', cssClass: 'tag--exploit' },
  'rhetorical-tactic': { label: 'Rhetorical Tactic', cssClass: 'tag--rhetoric' }
};

const ALL_TAGS = Object.keys(TAG_CONFIG);

// Tags shown in the filter bar. 'active-exploit' is excluded: every entry
// carrying it also carries 'cognitive-bias', so the two filters would return
// identical sets. It survives as a card chip via TAG_CONFIG.
const FILTERABLE_TAGS = ['cognitive-bias', 'rhetorical-tactic'];

// State
let activeFilter = 'all';

// ---- Rendering ----

function renderTags(tags) {
  return tags.map(t => {
    const cfg = TAG_CONFIG[t];
    return `<span class="tag ${cfg.cssClass}">${cfg.label}</span>`;
  }).join('');
}

function renderFilterBar() {
  const container = document.getElementById('archive-filters');
  if (!container) return;
  const buttons = [
    `<button class="filter-btn active" data-filter="all">All Files</button>`,
    ...FILTERABLE_TAGS.map(t =>
      `<button class="filter-btn" data-filter="${t}">${TAG_CONFIG[t].label}</button>`
    )
  ];
  container.innerHTML = buttons.join('');

  container.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderGrid();
  });
}

function renderGrid() {
  const grid = document.getElementById('archive-grid');
  if (!grid) return;

  const filtered = activeFilter === 'all'
    ? ARCHIVE_DATA
    : ARCHIVE_DATA.filter(a => a.tags.includes(activeFilter));

  grid.innerHTML = filtered.map(a => `
    <article class="dossier-card" data-id="${a.id}" tabindex="0" role="button" aria-label="Open dossier: ${a.name}">
      <div class="dossier-card__tags">${renderTags(a.tags)}</div>
      <div class="dossier-card__id">FILE ${String(ARCHIVE_DATA.indexOf(a) + 1).padStart(3, '0')}</div>
      <h3 class="dossier-card__title">${a.name}</h3>
      <p class="dossier-card__excerpt">${a.explanation.substring(0, 140)}…</p>
      <div class="dossier-card__footer">
        <span>▸ Open Dossier</span>
        <span>${a.relatedIds.length} linked files</span>
      </div>
    </article>
  `).join('');

  // Attach click handlers
  grid.querySelectorAll('.dossier-card').forEach(card => {
    card.addEventListener('click', () => openArchiveModal(card.dataset.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArchiveModal(card.dataset.id);
      }
    });
  });
}

let lastFocusedElement = null;

function openArchiveModal(id) {
  const archive = ARCHIVE_DATA.find(a => a.id === id);
  if (!archive) return;

  const modal = document.getElementById('archive-modal');
  const content = document.getElementById('modal-content');

  // Remember the opener (only when opening from the page, not when hopping
  // between dossiers via crosslinks) so focus can return on close
  if (!modal.classList.contains('active')) {
    lastFocusedElement = document.activeElement;
  }

  const idx = ARCHIVE_DATA.indexOf(archive);

  content.innerHTML = `
    <div class="modal__label">Archive File ${String(idx + 1).padStart(3, '0')}</div>
    <h2 class="modal__title" id="modal-title">${archive.name}</h2>
    <div class="modal__tags">${renderTags(archive.tags)}</div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Explanation</h3>
      <p>${archive.explanation}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Psychological Mechanism</h3>
      <p>${archive.mechanism}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Modern Examples</h3>
      <ul style="padding-left: var(--space-4); list-style: none;">
        ${archive.examples.map(ex => `<li style="margin-bottom: var(--space-3); padding-left: var(--space-4); border-left: 2px solid var(--border); font-size: var(--text-sm); color: var(--text-secondary);">${ex}</li>`).join('')}
      </ul>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Who Figured This Out</h3>
      <p>${archive.pioneer}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Inoculation Habit</h3>
      <div class="modal__habit">
        <p>💡 ${archive.habit}</p>
      </div>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-heading">Related Files</h3>
      <div class="modal__crosslinks">
        ${archive.relatedIds.map(rid => {
    const related = ARCHIVE_DATA.find(a => a.id === rid);
    return related ? `<button class="modal__crosslink" data-id="${rid}">${related.name}</button>` : '';
  }).join('')}
      </div>
    </div>
  `;

  // Cross-link click handlers
  content.querySelectorAll('.modal__crosslink').forEach(link => {
    link.addEventListener('click', () => openArchiveModal(link.dataset.id));
  });

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Move initial focus into the modal (Tab is trapped in initArchives)
  setTimeout(() => document.getElementById('modal-close').focus(), 100);
}

function closeArchiveModal() {
  const modal = document.getElementById('archive-modal');
  if (!modal.classList.contains('active')) return; // also guards the global Escape handler
  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

// ---- Init ----
function initArchives() {
  renderFilterBar();
  renderGrid();

  // Close modal handlers
  const modalEl = document.getElementById('archive-modal');
  document.getElementById('modal-close').addEventListener('click', closeArchiveModal);
  modalEl.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeArchiveModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeArchiveModal();
  });

  // Trap Tab within the modal while it's open
  modalEl.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusables = modalEl.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
