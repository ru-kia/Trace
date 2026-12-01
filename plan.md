# TRACE — Implementation Plan

## Product and implementation approach

Build a polished, responsive, client-only mystery investigation experience using HTML5, CSS3, and vanilla JavaScript. There will be no frontend framework, backend, external AI API, or runtime dependency. Structured JavaScript objects will hold all case content and answer keys. The application will render a single root document and switch between Home, Cases, Investigation, Progress, and About views through small reusable render/navigation functions. Browser `localStorage` will persist notes, reviewed evidence, selected connections, attempts, completed-case results, scores, and time tracking so users can resume on the same browser. A first-run / empty state and an explicit confirmation before resetting stored progress are part of the experience.

Each case data object contains the case file, three suspects, six evidence records, five chronological timeline events, objective, misleading and meaningful cues, answer choices, and a complete solution explanation. All clues necessary to deduce each answer are exposed in the case; solutions remain hidden until a deduction submission. For Case 01, Maya Patel's post-2:00 PM badge entry, the matching loan-return cabinet receipt/serial, and the corridor report contradict her claim that she never returned; the laptop was safely placed in the media return cabinet. For Case 02, a documented humidity alert and Mei Tan's authorized service-badge entry plus the trolley photograph/log place the book in conservation Hold B; the visitor receipt and distinctive bookmark are red herrings, not proof of theft. For Case 03, the phone record, visible device time-zone setting, and wall-clock reference demonstrate the same call shown one hour apart; the confusing messages were a clock-offset and crackly-line mix-up rather than a deliberate deception. Provide at least two harmless misleading cues and two meaningful clues per case.

Evidence can be opened in an accessible detail dialog, marked reviewed, and revisited. Timeline entries are interactive. Connection creation uses a selected suspect, selected evidence, and a short explanation, with remove controls and a visual connected-pair list. Deduction submission requires an answer, may include reasoning and supporting evidence, and reports correctness, important evidence, contradictions, explanation, and score only after submission. Scoring favors review, clue selection, meaningful connections, correct answers, and coherent written reasoning; correctness bonus is gated by reviewing evidence to discourage guessing.

## Design

- **Design movement:** Neo-noir case-file editorial, blending the calm hierarchy of a professional analytics console with the tactile atmosphere of an investigator's evidence desk.
- **Core principles:** 1) make the next investigative action obvious; 2) give evidence and timeline equal editorial weight; 3) use restrained atmosphere without sacrificing legibility; 4) keep every interaction reversible and understandable.
- **Color philosophy:** Near-black and deep navy are the quiet room around the case; violet signals active analysis and progress; muted off-white and cool grey keep long-form evidence readable; restrained red marks contradictions and high-priority evidence only.
- **Layout paradigm:** A wide, left-aligned editorial workspace with a narrow persistent side rail and a large, asymmetrical case canvas; landing hero balances copy against the custom investigation illustration; on small screens the rail collapses to a labeled top/bottom navigation and content becomes one column.
- **Signature elements:** Fine evidence-index rules and numbered tags; violet focus halos around active evidence; thin red contradiction markers on timeline entries.
- **Interaction philosophy:** A deliberate, low-motion tool: visible selected states, direct action feedback, accessible labels, dialog focus management, and no hidden drag-only controls. All key interactions work by click/tap and keyboard.
- **Animation:** Short opacity/transform transitions (roughly 160–220 ms) for navigation, cards, and dialogs; respect `prefers-reduced-motion`; no looping ambient motion or excessive animation.
- **Typography system:** A high-legibility system sans for UI/body, a restrained editorial serif for display headings, and a tabular monospace for case IDs and timestamps, all from local system stacks to avoid external font dependencies.
- **Brand essence:** A reasoning lab for curious investigators who solve fictional mysteries by connecting evidence rather than guessing. Personality: perceptive, composed, immersive.
- **Brand voice:** Concise and observant, with action-oriented prompts. Examples: “Every detail belongs to a timeline.” “The file is open. The answer is yours.”
- **Wordmark & logo:** Custom CSS/inline-SVG fingerprint-inside-a-cropped-evidence-frame mark paired with the spaced TRACE wordmark; no dependence on generated text.
- **Signature brand color:** Electric iris violet (`#9B7BFF`).

## Project structure

- `index.html` — semantic page shell, accessible landmarks, navigation, dialogs/toasts container, and entry points for client-rendered views.
- `style.css` — responsive dark palette, landing/dashboard/case-library layouts, dialog and timeline styling, states, focus styles, and reduced-motion behavior.
- `script.js` — structured case objects, navigation and rendering, LocalStorage persistence, suspect/evidence/timeline interactions, connection-board operations, deduction validation/reveals, scoring, progress summaries, and reset/resume flows.
- `trace-hero.svg` — self-contained evidence-desk illustration and GitHub-Pages-safe fallback; the generated custom hero is also referenced by its returned Manus Storage path in the landing hero.
- `trace-mark.svg` — scalable fingerprint favicon matching the TRACE brand mark.
- `manus-routes.json` — WebDev route declaration for the single `/` document; keep aligned with source.
- `TODO.md` — accepted product behavior and scope, grouped by deliverable outcome.

## Build and serving

Serve the project root directly during development with a foreground Python static HTTP server on the WebDev preview port. No package manager or framework is needed. For static WebDev publication, prepare a clean `dist/` copy of the six browser-facing files (`index.html`, `style.css`, `script.js`, `trace-hero.svg`, `trace-mark.svg`, and `manus-routes.json`); GitHub Pages may serve the same project files from the repository root. Use relative asset paths for the repository-hosted files.
