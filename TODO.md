# TRACE — Product Outcomes

- [x] **A responsive, accessible static mystery-solving website**
  - Use HTML5, CSS3, vanilla JavaScript, and LocalStorage for saving progress.
  - Do not use React, Vue, Angular, or other frontend frameworks.
  - The website must be responsive and compatible with GitHub Pages.
  - Create an immersive investigation experience that remains clean, professional, easy to use, and suitable for a developer portfolio.
  - Use a near-black and deep-navy background, purple/violet accents, white and muted-grey typography, subtle red accents for important evidence, rounded cards and panels, soft shadows and glowing highlights, modern icons, smooth transitions, and a professional dashboard layout.
  - Resemble a combination of a detective investigation board and a modern analytical dashboard; avoid excessive animations and unnecessary clutter.
  - Have functional navigation; responsive layouts; accessible buttons and labels; helpful messages; confirmation before resetting progress; resumable unfinished cases; prevention of incomplete submissions; clear empty states; smooth interactions; and every button performs its intended action.
  - Separate the project into `index.html`, `style.css`, and `script.js`; additional case-data files are allowed. Use reusable JavaScript functions and objects; store case information in structured JavaScript objects rather than hardcoding every case directly into HTML; include comments explaining important logic.
  - Build a functional website, not just a visual mockup. Keep code beginner-friendly. Do not use a backend or external AI APIs. Do not create fake functionality. Ensure all case solutions are logically consistent, LocalStorage works correctly, paths are relative, and the project can be deployed to GitHub Pages.
  - Keep the website visually impressive but not overly complicated.

- [x] **TRACE landing page and investigation entry points**
  - Include a TRACE logo with a fingerprint icon and navigation for Home, Cases, My Progress, and About.
  - Include the hero heading “Think. Connect. Solve.”, a short description explaining the investigation experience, a featured mystery case, a “Start Investigation” button, an “Explore Cases” button, and a cinematic detective investigation illustration.
  - Include a section explaining how users investigate: 1. Examine the case. 2. Review the suspects. 3. Analyze the evidence. 4. Connect the clues. 5. Make your deduction.

- [x] **Fictional mystery case library and structured case data**
  - Display fictional mystery cases. Each case card contains a case number, case title, short description, difficulty level, estimated solving time, and progress status.
  - Include the difficulty levels Easy, Medium, and Hard.
  - Initially create three cases:
    - **Case 01: The Missing Laptop** — A laptop disappears from a school computer lab between 2:00 PM and 3:00 PM. The user must investigate who had access to the lab and determine which suspect's statement conflicts with the evidence.
    - **Case 02: The Library Heist** — A valuable book disappears from a university library. The user must examine visitor records, witness statements, and the timeline to identify the most likely explanation.
    - **Case 03: The Midnight Call** — A mysterious phone call creates confusion between several people. The user must compare call records, statements, and timestamps to determine what actually happened.
  - All cases must be fictional and based on harmless mystery-solving scenarios.

- [x] **Interactive investigation case files, suspects, evidence, timeline, and notes**
  - When a user opens a case, display an interactive investigation dashboard.
  - The Case File displays the case title, case description, important details, time of incident, location, and investigation objectives.
  - Each suspect has a fictional name, profile image or avatar, background information, relationship to the case, statement or alibi, and relevant information; clicking a suspect displays their complete profile.
  - Display evidence as interactive cards (examples include security camera report, witness statement, access log, handwritten note, photograph, timeline record, and digital document). Clicking an evidence card opens a modal or detail panel containing the full evidence description. Users can mark evidence as reviewed.
  - Create a visual timeline of events. Users can view events chronologically, compare event times, identify contradictions, and click an event to view details.
  - Allow users to write their own investigation notes and save notes automatically using LocalStorage.
  - For every case, create 3 fictional suspects, 5 to 7 evidence items, a timeline containing 4 to 6 events, at least 2 misleading but harmless clues, at least 2 meaningful clues, and a clear logical explanation of the solution.
  - Each solution must be consistent with the evidence. Avoid cases where the answer depends on information that the user was never given. The user must be able to solve the mystery by examining the available information.
  - Do not reveal the solution before the user submits their answer.

- [x] **Simple evidence-connection board**
  - Users can select a suspect, select a piece of evidence, connect the evidence to the suspect, add a short explanation for the connection, and remove connections.
  - Display connected evidence visually using cards and connecting lines.
  - Keep this feature simple: a clickable connection system is sufficient for the first version.

- [x] **Deduction submission, logical solutions, and retry flow**
  - At the end of an investigation, allow the user to submit a conclusion containing a selected suspect or explanation, optional written reasoning, and evidence supporting the conclusion.
  - After submission, display whether the conclusion is correct, a detailed explanation of the solution, which evidence was most important, which contradictions helped solve the mystery, and a score based on the investigation.
  - Allow users to retry if their first answer is incorrect.
  - Do not reveal any solution before submission.

- [x] **Investigation scoring and progress summary**
  - Award points for reviewing evidence, identifying important clues, making correct connections, correctly identifying the solution, and providing a logical explanation.
  - Display investigation score, accuracy percentage, number of clues reviewed, and number of cases completed.
  - Do not reward users for guessing without examining evidence.

- [x] **My Progress, achievements, and persistent resumable state**
  - The My Progress page shows completed cases, cases in progress, total investigation points, accuracy rate, average solving time, and achievements.
  - Include the example achievements First Case Solved, Evidence Expert, Timeline Detective, and Master Investigator.
  - Save progress using LocalStorage.
