# METACOGNATE

**Cognitive literacy microsite — learn to see the strings.**

🔗 **Live site:** [metacognate.houseofklaus.net](https://metacognate.houseofklaus.net)

![METACOGNATE social preview](assets/og-image.png)

An interactive educational experience that teaches visitors to recognize common manipulation tactics used in marketing, media, rhetoric, UX design, and political discourse. It's wrapped in a tongue-in-cheek "superpower discovery" narrative — the framing is a bit, but every bias and tactic documented is grounded in peer-reviewed research, with sources linked throughout.

## Quick Start

No build tools, no dependencies, no framework. Serve the folder (or just open the file):

```
# Option A: Open directly
open index.html

# Option B: Serve locally
python3 -m http.server 8000     # or: npx -y serve .
```

## What's Inside

| Section | Description |
|---|---|
| **Hero** | Terminal-style intro with typing animation (deferred until the disclaimer overlay is dismissed) |
| **The Awakening** | The narrative hook — meet The Architects and The Metacognates |
| **What Is This?** | Metacognition + inoculation-theory explainer |
| **The Archives** | 12 filterable dossiers on cognitive biases & rhetorical tactics, cross-linked in a modal |
| **Spot the Exploit** | Find the 5 manipulation tactics on a mock product page — false alarms go on your record |
| **Debate Decoder** | Identify the rhetorical fallacy in 5 statements, with "why your pick was wrong" feedback |
| **The Blind Protocol** | Vote on an unattributed policy, then see who "proposed" it — attribution is randomized per session and flips on replay |
| **Field Guide** | The six portable habits, condensed, with deep links back to the dossiers |
| **Sources** | The receipts — the research behind every entry, linked |

## Implementation Notes

- Pure HTML / CSS / vanilla JS — no framework, no build step, zero dependencies
- Statically deployable anywhere (GitHub Pages, Netlify, Vercel, S3, etc.)
- `IntersectionObserver`-driven scroll-spy nav and fade-in animations
- Accessible: full keyboard support, modal focus traps with focus return, `aria-live` announcements for interactive feedback, `prefers-reduced-motion` respected throughout
- Responsive design with mobile breakpoints

## Project Structure

```
├── index.html
├── css/
│   ├── variables.css      # Design tokens
│   ├── base.css           # Reset, typography, utilities
│   ├── components.css     # Reusable UI components
│   └── sections.css       # Section-specific styles
├── js/
│   ├── main.js            # Nav, animations, orchestration
│   ├── archives.js        # Archive data + rendering
│   ├── sim-exploit.js     # "Spot the Exploit" simulation
│   ├── sim-debate.js      # "Debate Decoder" simulation
│   └── blind-protocol.js  # Blind Protocol mini-module
├── assets/
│   └── og-image.png       # Social preview image
└── README.md
```

## License

Educational use. All rights reserved.
