# PhishLab

PhishLab is a bilingual, browser-based educational game that teaches users to recognize scam warning signs and choose safe verification habits. It is designed for a free hackathon demo and for use on phones and desktop computers.

## Problem and audience

People receive urgent messages, impersonation attempts, suspicious payment requests, and increasingly realistic AI-generated content. PhishLab helps the general public, students, and workplace users practice decisions without exposing them to real malicious content.

## Features

- French and English interfaces
- 24 original fictional scenarios, 8 per level
- Beginner, intermediate, and advanced rounds
- Eight-mission rounds with 100 points per correct answer
- Immediate, accessible corrections and independent-verification guidance
- Local saved progress and settings
- Distinct error-review training mode
- Dark, light, and system themes
- Responsive keyboard-accessible interface

## Run locally

No build or package installation is required.

```bash
cd phishlab
python3 -m http.server 4173
```

Open `http://localhost:4173`.

With Node.js available, run:

```bash
npm test
```

## Architecture

- `index.html`: application shell
- `css/`: design tokens and responsive styles
- `js/`: lightweight hash router, state, storage, translations, game logic, and views
- `js/data/scenarios.js`: bilingual fictional scenarios
- `tests/`: Node.js built-in tests

All game data is local. The app uses no account, backend, database, tracking, API, CDN, or external network resource.

## Safety and limits

Scenarios are clearly labeled simulations and contain no active links, real organizations, credential forms, real contact details, or security-attack tooling. A message labeled “usual” in a simulation is not a guarantee of authenticity. PhishLab teaches verification habits and cannot detect every fraud.

## Resources

- The interface and SVG artwork were created for this project.
- Fonts use the operating-system sans-serif stack; no font is downloaded.
- License: MIT (see `LICENSE`).

## AI transparency

The project implementation and scenario drafts were assisted by AI tools. The author remains responsible for reviewing, adapting, testing, and demonstrating the result. No third-party AI service is called at runtime.
