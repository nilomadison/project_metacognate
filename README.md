# METACOGNATE

**Cognitive Literacy Microsite — Phase 1 MVP**

An interactive educational experience designed to teach users to recognize common manipulation tactics used in marketing, media, rhetoric, UX design, and political discourse.

## Quick Start

No build tools, no dependencies. Just open the file:

```
# Option A: Open directly
open index.html

# Option B: Serve locally (recommended for full functionality)
npx -y serve .
```

Then visit `http://localhost:3000` (or whatever port is assigned).

## What's Inside

| Section | Description |
|---|---|
| **Hero** | Terminal-style intro with typing animation |
| **What Is This?** | Metacognition + inoculation explainer |
| **The Archives** | 12 dossier cards covering cognitive biases & rhetorical tactics |
| **Spot the Exploit** | Interactive simulation — find manipulation on a mock product page |
| **Debate Decoder** | Interactive simulation — identify rhetorical fallacies |
| **The Blind Protocol** | Identity-blind policy evaluation exercise |
| **Field Guide** | 6 portable cognitive habits |
| **Sources** | Academic references & further reading |

## Architecture

- Pure HTML / CSS / vanilla JS — no framework, no build step
- Static deployable (GitHub Pages, Netlify, Vercel, S3, etc.)
- Responsive design with mobile breakpoints
- Accessible contrast and keyboard navigation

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
