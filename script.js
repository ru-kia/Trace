/* TRACE is a no-framework, client-side investigation lab. Case content lives here as data. */
const CASES = [
  {
    id: "c01", number: "CASE 01", title: "The Missing Laptop", difficulty: "Easy", minutes: 8,
    short: "A school lab laptop vanishes between the afternoon classes. One statement doesn't match the record.",
    description: "A laptop disappears from a school computer lab between 2:00 PM and 3:00 PM. The school believes the machine may have been misplaced during an end-of-day room reset. Determine who had access to the lab and which statement conflicts with the evidence.",
    incidentTime: "2:00 PM–3:00 PM", location: "North Hall · Computer Lab 2", asset: "Lab laptop · asset ending 413",
    objectives: ["Establish who entered the room during the incident window.", "Compare the access record with each suspect's statement.", "Determine where the laptop was placed after leaving the lab."],
    suspects: [
      { id: "maya", name: "Maya Patel", initials: "MP", role: "Student lab assistant", relation: "Maya helps reset Lab 2 and can use the media-return cabinet. Her shift normally ends before the last class change.", statement: "I finished my shift at 2:05. I didn't go back into the lab after that.", detail: "Maya's shift includes checking the loaner cabinet and returning shared devices to their labeled shelves. Her note says she was covering the lab's closing checklist that afternoon." },
      { id: "theo", name: "Theo Brooks", initials: "TB", role: "Grade 11 student", relation: "Theo used a workstation during the second-period project block and left his notebook at a desk.", statement: "I packed up at 2:20 and went straight to the library.", detail: "The library sign-in tablet records Theo arriving at 2:27. His backpack was searched with permission and contained no laptop; he had asked about the printer, not the missing machine." },
      { id: "rowan", name: "Rowan Chen", initials: "RC", role: "Computer science teacher", relation: "Rowan supervises the room and issued the afternoon equipment checklist.", statement: "I was in the faculty room from 2:00 onward. I only asked for the lab count by email.", detail: "Rowan's calendar shows a department meeting beginning at 2:00. The email request asked Maya to place any equipment tagged for media service in the labeled return cabinet." }
    ],
    evidence: [
      { id: "l1", type: "Security report", title: "North window check", summary: "The open window looks suspicious at first glance.", full: "At 1:42 PM, a custodian found the north window unlatched by a few centimeters. The sill was dusty, the exterior ledge was undisturbed, and the room is on the second floor. No one reported seeing anyone enter through it.", reviewedLabel: "Room condition", misleading: true },
      { id: "l2", type: "Access log", title: "Badge entry · 2:42 PM", summary: "Maya's badge was used inside Lab 2 after she said she left.", full: "The electronic door reader logged Maya Patel's assistant badge at 2:42 PM. Theo Brooks's temporary student pass was logged out at 2:19 PM. Rowan Chen's staff badge was not used at the lab door during the incident window.", reviewedLabel: "Access record", important: true },
      { id: "l3", type: "Digital document", title: "Cabinet return scan", summary: "A media-cabinet receipt carries Maya's initials and the laptop's asset number.", full: "At 2:49 PM, a return was scanned into Media Cabinet C. The receipt reads “Lab 2 → Media C”, initials MP, and asset number ending 413—the number on the missing laptop's inventory sticker. The cabinet check was filed under media returns, not the classroom inventory.", reviewedLabel: "Return receipt", important: true },
      { id: "l4", type: "Witness statement", title: "Corridor desk note", summary: "A staff member saw a closed silver laptop headed toward Media C.", full: "The corridor desk attendant wrote at 2:46 PM: “A closed silver laptop in a blue sleeve went toward Media C with someone wearing the lab-assistant lanyard.” The attendant did not see the person's face, but the blue sleeve is listed on Lab 2's inventory sheet.", reviewedLabel: "Witness note", important: true },
      { id: "l5", type: "Handwritten note", title: "Printer reminder", summary: "A note about the printer distracts from the equipment trail.", full: "A sticky note on the printer says “Please leave laptop near printer after class?” It is unsigned, refers to no asset number, and was written before the afternoon class. No device was recorded as checked out to the person who left it.", reviewedLabel: "Unsigned note", misleading: true },
      { id: "l6", type: "Inventory sheet", title: "End-of-day count", summary: "The classroom shelf was empty; Media Cabinet C was not included in that count.", full: "At 3:05 PM, the room monitor counted the Lab 2 shelf as one laptop short. The checklist covers the lab shelf only and does not include Media Cabinet C. A note at the bottom says “Check media returns for transfers before filing loss report.”", reviewedLabel: "Inventory check", important: true }
    ],
    timeline: [
      { id: "lt1", time: "1:42 PM", title: "Window found ajar", summary: "The sill and exterior ledge show no disturbance.", detail: "A custodian notes the unlatched north window before the incident period. There is no evidence of entry through it.", contradiction: false },
      { id: "lt2", time: "2:05 PM", title: "Maya says her shift ends", summary: "Her later statement says she did not return.", detail: "Maya reports leaving Lab 2 at 2:05 PM. The badge log and cabinet receipt will test whether this timeline is complete.", contradiction: true },
      { id: "lt3", time: "2:19 PM", title: "Theo's pass logs out", summary: "The student exit is recorded before the badge re-entry.", detail: "Theo's temporary pass logs out at 2:19 PM, followed by his library sign-in at 2:27 PM.", contradiction: false },
      { id: "lt4", time: "2:42–2:49 PM", title: "Badge entry, then cabinet scan", summary: "Maya's badge is used; asset 413 reaches Media C seven minutes later.", detail: "The access record and the matched serial-number return receipt form a continuous path from Lab 2 to Media Cabinet C.", contradiction: true },
      { id: "lt5", time: "3:05 PM", title: "Room inventory filed", summary: "The room shelf count misses the separate media return.", detail: "The room count notes a transfer check should be made before the item is reported lost.", contradiction: false }
    ],
    answers: [
      { id: "maya", label: "Maya Patel" }, { id: "theo", label: "Theo Brooks" }, { id: "rowan", label: "Rowan Chen" }
    ],
    solution: {
      answerId: "maya", connectionSuspect: "maya", coreEvidence: ["l2", "l3", "l4", "l6"],
      explanation: "Maya's account conflicts with the badge record: her assistant badge opened Lab 2 at 2:42 PM after she said she left at 2:05 and did not return. Seven minutes later, a receipt with her initials records the exact laptop asset number in Media Cabinet C. The corridor note independently places a blue-sleeved laptop heading to media returns. The laptop was transferred to the correct cabinet but missed by the lab-only count; the evidence supports a misfiled handoff, not a theft.",
      contradictions: "Maya's “I didn't go back” statement conflicts with her 2:42 badge entry and the 2:49 return receipt. The window clue is not evidence of entry: its sill and exterior ledge are undisturbed. The unsigned printer note has no asset number and does not explain the tracked return.",
      hint: "Compare the 2:05 statement with the badge log, then match the laptop's asset number to the cabinet receipt."
    }
  },
  {
    id: "c02", number: "CASE 02", title: "The Library Heist", difficulty: "Medium", minutes: 12,
    short: "A rare atlas is missing from the university gallery. Visitor records and a service log tell different stories.",
    description: "A valuable atlas disappears from a university library's rare-book display. Visitor records, witness statements, and the conservation timeline can identify the most likely explanation—and whether the volume actually left the library.",
    incidentTime: "11:45 AM–12:45 PM", location: "Westbridge University · Special Collections", asset: "Aster Atlas · accession 1887.04",
    objectives: ["Place each visitor and staff member on the timeline.", "Compare access records with the library's conservation notes.", "Find the last documented location of the atlas."],
    suspects: [
      { id: "mei", name: "Mei Tan", initials: "MT", role: "Conservation librarian", relation: "Mei monitors the rare-book room and has authorized access to the climate-controlled hold room.", statement: "I only moved empty trays during the humidity alert. I left the atlas on display.", detail: "Mei's preservation checklist notes the alert began just before noon. Her service badge can enter the hold room, and the return-to-shelf record is completed after a conservation move." },
      { id: "inez", name: "Inez Calder", initials: "IC", role: "Collections archivist", relation: "Inez prepared the atlas display and had a red cloth bookmark on the desk.", statement: "I catalogued at the east desk; I didn't take the atlas off display.", detail: "Inez catalogues the atlas collection and uses cloth markers to track page condition. Her desk is inside the reading room, but she has no service-badge access to Hold B." },
      { id: "oliver", name: "Oliver Grant", initials: "OG", role: "Graduate researcher", relation: "Oliver checked in for a periodicals table during the report; his public-room visit drew attention but did not grant access to the service corridor.", statement: "I signed in to read a journal. I never entered Special Collections.", detail: "Oliver's visitor slip mentions a journal title and records his reading-room seat. The service corridor is restricted to staff. His canvas book tote was empty when he left." }
    ],
    evidence: [
      { id: "b1", type: "Climate alert", title: "Humidity threshold notice", summary: "An approved preservation hold began at 12:03 PM.", full: "At 12:03 PM, the rare-book room sensor recorded humidity above the preservation threshold. The duty checklist says “Move Aster Atlas 1887.04 to climate Hold B; alert Mei Tan; verify shelf scan after room stabilizes.” The notice was acknowledged from the conservation terminal.", reviewedLabel: "Preservation notice", important: true },
      { id: "b2", type: "Access log", title: "Service corridor badge", summary: "Only Mei's staff badge opened Hold B during the relevant window.", full: "The service-door log records Mei Tan's badge entering the climate-control corridor at 12:18 PM. Neither the visitor pass used by Oliver nor Inez Calder's reading-room key opened Hold B. The door was closed again at 12:31 PM.", reviewedLabel: "Door record", important: true },
      { id: "b3", type: "Security photograph", title: "Conservation trolley frame", summary: "A covered volume matching the atlas folder is on the service trolley.", full: "The corridor camera captures a padded conservation trolley at 12:24 PM. A corner of a green cloth volume sleeve, matching the atlas display sleeve, is visible beneath the humidity cover. The trolley is moving toward Hold B; the person's face is outside the frame.", reviewedLabel: "Trolley image", important: true },
      { id: "b4", type: "Visitor record", title: "Reading-room sign-in", summary: "Oliver's visit overlaps the report, but his pass stays in the public rooms.", full: "Oliver Grant checked in at 11:52 AM to use a periodicals table. His visitor badge was scanned at the reading-room desk and later at the main exit; it was never accepted by the Special Collections service door.", reviewedLabel: "Visitor record", misleading: true },
      { id: "b5", type: "Photograph", title: "Red cloth marker", summary: "A distinctive bookmark is on Inez's desk, not inside the atlas.", full: "A desk photograph shows Inez's red cloth page marker beside a closed reference catalogue. The library uses identical markers for many volumes. The image does not show the Aster Atlas or an unauthorized movement of a book.", reviewedLabel: "Desk photograph", misleading: true },
      { id: "b6", type: "Digital document", title: "Hold B shelf scan", summary: "A hold-room scan lists the atlas under its accession number at 12:27 PM.", full: "The scanner in climate Hold B logged accession 1887.04 at 12:27 PM. The entry is attached to Mei Tan's service session. The main display shelf was not scanned again until the humidity alert cleared, which explains the temporary “not on shelf” result.", reviewedLabel: "Hold-room scan", important: true }
    ],
    timeline: [
      { id: "bt1", time: "11:52 AM", title: "Oliver signs in", summary: "His visitor pass is scoped to the public reading rooms.", detail: "The sign-in record ties Oliver's visit to a periodicals table and does not grant service-corridor access.", contradiction: false },
      { id: "bt2", time: "12:03 PM", title: "Humidity alert acknowledged", summary: "The conservation checklist authorizes moving the atlas to Hold B.", detail: "The alert names the exact accession number and the climate hold location; the record is visible to the staff handling the room.", contradiction: false },
      { id: "bt3", time: "12:18 PM", title: "Mei enters service corridor", summary: "Her badge opens the climate-control route.", detail: "The service log shows Mei's badge entering; public visitor credentials do not open this door.", contradiction: true },
      { id: "bt4", time: "12:24–12:27 PM", title: "Trolley and Hold B scan", summary: "A matching sleeve appears on the trolley; the accession is scanned into Hold B.", detail: "The camera and destination scan establish that the atlas is inside the library's preservation room, not removed from the building.", contradiction: true },
      { id: "bt5", time: "12:41 PM", title: "Display shelf checked", summary: "The room count reports a missing display item before checking the hold shelf.", detail: "The shelf scan was taken before the conservation transfer was reconciled. The next checklist item is the Hold B lookup.", contradiction: false }
    ],
    answers: [
      { id: "mei", label: "Mei Tan moved it under the preservation hold" }, { id: "inez", label: "Inez Calder removed it from the display" }, { id: "oliver", label: "Oliver Grant carried it out as a visitor" }
    ],
    solution: {
      answerId: "mei", connectionSuspect: "mei", coreEvidence: ["b1", "b2", "b3", "b6"],
      explanation: "The atlas was not stolen. The humidity notice explicitly authorized moving accession 1887.04 to climate Hold B. Mei's service badge opened that route, a camera shows the matching sleeve on the conservation trolley, and the Hold B scanner records the same accession under Mei's service session. The display was reported empty before the transfer was reconciled.",
      contradictions: "Mei's statement that she moved only empty trays conflicts with the authorized transfer checklist and the Hold B scan. Oliver's visitor receipt is a red herring: his badge never entered the restricted corridor. Inez's red marker is a common conservation tool and does not connect her to the atlas movement.",
      hint: "Look for a destination scan and compare it with the climate alert. A missing shelf item is not necessarily missing from the library."
    }
  },
  {
    id: "c03", number: "CASE 03", title: "The Midnight Call", difficulty: "Hard", minutes: 10,
    short: "One late-night call leaves three people with different times and different versions of the message.",
    description: "A midnight phone call creates confusion among a small volunteer team about which entrance to use. Compare the call records, each person's statement, and the devices' timestamps to determine what actually happened.",
    incidentTime: "11:00 PM–12:45 AM", location: "Riverside Arts Hall · east lobby", asset: "Call record · event night",
    objectives: ["Reconcile the carrier log with the recipient's phone display.", "Compare the spoken message with the written clarification.", "Decide whether anyone deliberately changed the instructions."],
    suspects: [
      { id: "nora", name: "Nora Bell", initials: "NB", role: "Volunteer coordinator", relation: "Nora called the late-shift team to confirm the venue entrance.", statement: "I called at 12:14 and said to use the east entrance.", detail: "Nora's phone is synchronized to the venue's local time. She followed up in writing when she learned the line was unclear." },
      { id: "ellis", name: "Ellis Park", initials: "EP", role: "Night desk volunteer", relation: "Ellis received the call and logged the time shown on the desk phone.", statement: "I got the call at 11:14. I heard “west entrance,” so I wrote that down.", detail: "The desk handset's clock was still set to the prior UTC−1 time zone after a trip. The carrier's venue-time log uses local time. A low-quality line made the direction hard to hear." },
      { id: "jules", name: "Jules Rivera", initials: "JR", role: "Message relay volunteer", relation: "Jules relayed the location to the rest of the group after Ellis's call.", statement: "Ellis told me west, so I forwarded what I heard. Nora corrected it later.", detail: "Jules copied the first message instead of changing it. Their group note shows the correction arrived before the team opened the west door." }
    ],
    evidence: [
      { id: "m1", type: "Carrier record", title: "Incoming call · 12:14 AM local", summary: "The venue-time call log records one call from Nora to Ellis.", full: "Carrier log, event-night local time: 12:14 AM, incoming from Nora Bell to Ellis Park, duration 2 minutes 36 seconds. There is no second incoming call from Nora during the incident window.", reviewedLabel: "Carrier timestamp", important: true },
      { id: "m2", type: "Statement", title: "Nora's call note", summary: "Nora recalls placing the call at 12:14 AM and saying “east”.", full: "Nora's signed shift note reads: “12:14 — called Ellis; use the east entrance; check in at the lobby.” She says she called once, then sent a correction after hearing that the first message was unclear.", reviewedLabel: "Caller statement", important: true },
      { id: "m3", type: "Digital settings", title: "Desk handset time zone", summary: "Ellis's handset was set to UTC−1, one hour behind venue time.", full: "A settings screen captured at 12:41 AM local shows the desk handset's time zone set to UTC−1. The handset display is one hour behind the venue's local clock. A 12:14 AM local incoming call would appear as 11:14 PM on that handset.", reviewedLabel: "Device setting", important: true },
      { id: "m4", type: "Message record", title: "Entrance correction · 12:22 AM", summary: "Nora's follow-up says EAST in all caps after the line was misunderstood.", full: "At 12:22 AM local, Nora sent Jules: “EAST entrance, not west — the line was crackly. Please confirm with Ellis.” The message is delivered before the volunteers depart for the lobby.", reviewedLabel: "Follow-up message", important: true },
      { id: "m5", type: "Handwritten note", title: "Calendar margin", summary: "A previous shift's “midnight” reminder is unrelated to the call.", full: "A paper calendar has an old note saying “midnight check = 12”. It was written for last month's overnight rehearsal and does not carry a date or phone number. It is not a call record.", reviewedLabel: "Old reminder", misleading: true },
      { id: "m6", type: "Line report", title: "Call quality note", summary: "A brief crackle overlapped the entrance direction.", full: "The venue desk's service ticket for that night notes a short static burst on the line between 12:14 and 12:16 AM local. Ellis's note says the word before “entrance” sounded like “west”; Nora and Jules both note that she corrected it in writing at 12:22.", reviewedLabel: "Service note", important: true },
      { id: "m7", type: "Switchboard record", title: "Automated nightly reminder", summary: "A 11:58 PM reminder mentioning the west foyer is unrelated to Nora's call.", full: "The venue switchboard has a 11:58 PM outgoing reminder to all desks: “Close the west foyer after rehearsal.” Its directory label identifies it as the building's automatic nightly message. It is not an incoming caller, is not tied to the 12:14 AM carrier record, and was sent before Nora's single incoming call.", reviewedLabel: "Auto reminder", misleading: true }
    ],
    timeline: [
      { id: "mt1", time: "11:14 PM · handset", title: "Call appears on Ellis's phone", summary: "The display is one hour behind the carrier's venue time.", detail: "Ellis's handset uses UTC−1, so the 12:14 AM local call appears as 11:14 PM on the desk screen.", contradiction: true },
      { id: "mt2", time: "12:14 AM · local", title: "Nora's single call connects", summary: "Carrier record: one 2m 36s call to Ellis.", detail: "The carrier timestamp is the venue-local reference. It matches Nora's note and differs from the desk handset by exactly one hour.", contradiction: true },
      { id: "mt3", time: "12:16 AM", title: "Crackle noted on the line", summary: "The entrance direction is difficult to hear.", detail: "A service ticket logs a brief static burst while the volunteers were discussing which entrance to use.", contradiction: false },
      { id: "mt4", time: "12:22 AM", title: "Nora sends a correction", summary: "The message explicitly says EAST, not west.", detail: "The corrected written instruction is delivered before the group moves toward an entrance.", contradiction: true },
      { id: "mt5", time: "12:31 AM", title: "Jules confirms the east lobby", summary: "The team receives the corrected location.", detail: "Jules confirms the corrected entrance with Ellis; nobody needs to enter the wrong door.", contradiction: false }
    ],
    answers: [
      { id: "time-offset", label: "A one-hour clock offset and a crackly line caused the mismatch" }, { id: "nora", label: "Nora deliberately changed the entrance instructions" }, { id: "jules", label: "Jules altered the call record before relaying it" }
    ],
    solution: {
      answerId: "time-offset", connectionSuspect: "ellis", coreEvidence: ["m1", "m2", "m3", "m4", "m6"],
      explanation: "There was one call, not two: the carrier records it at 12:14 AM venue time, while Ellis's UTC−1 handset displays 11:14 PM. Nora's contemporaneous note says “east,” the line report records static during the call, and her 12:22 message corrects the misunderstood direction before the team leaves. The timeline and wording show a time-zone mismatch plus a crackly line, not deliberate deception.",
      contradictions: "Ellis's 11:14 handset time appears to conflict with the carrier's 12:14 local time, but the handset was exactly one hour behind. The spoken “west” recollection conflicts with Nora's written instruction and her timely EAST correction; the line report explains why the direction was misheard. The undated calendar note is unrelated.",
      hint: "Check each device's clock setting before comparing the displayed times. Then find a message sent before anyone acts on the disputed direction."
    }
  }
];

const STORAGE_KEY = "trace-investigation-v1";
const emptyState = () => ({
  version: 1, notes: {}, reviewed: {}, important: {}, connections: {}, submissions: {}, drafts: {},
  startedAt: {}, completed: {}, scores: {}, timelineViewed: {}
});
let state = loadState();
let activeView = "home";
let activeCaseId = null;
let caseFilter = "All";
let menuOpen = false;
let toastTimer = null;
let storageWarningShown = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.version === 1) return { ...emptyState(), ...saved };
  } catch (error) { console.warn("TRACE could not read saved browser progress.", error); }
  return emptyState();
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) {
    console.warn("TRACE could not save browser progress.", error);
    if (!storageWarningShown) { storageWarningShown = true; toast("Your browser could not save this change. Check its storage settings."); }
  }
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function caseById(id) { return CASES.find((item) => item.id === id); }
function suspectById(caseData, id) { return caseData.suspects.find((item) => item.id === id); }
function evidenceById(caseData, id) { return caseData.evidence.find((item) => item.id === id); }
function ensureCaseState(id) {
  for (const collection of ["reviewed", "important", "connections", "submissions", "drafts", "timelineViewed"]) {
    if (!state[collection][id]) state[collection][id] = collection === "drafts" ? { answerId: "", support: [], reasoning: "" } : [];
  }
  if (!state.notes[id]) state.notes[id] = "";
}
function hasStarted(id) { return Boolean(state.startedAt[id]); }
function caseStatus(id) { return state.completed[id] ? "Completed" : hasStarted(id) ? "In progress" : "Not started"; }
function reviewedCount(id) { ensureCaseState(id); return state.reviewed[id].length; }
function allAttempts() { return CASES.flatMap((item) => state.submissions[item.id] || []); }
function totalPoints() { return Object.values(state.scores).reduce((sum, points) => sum + (Number(points) || 0), 0); }
function completedCount() { return Object.keys(state.completed).filter((id) => Boolean(state.completed[id])).length; }
function accuracy() { const attempts = allAttempts(); return attempts.length ? Math.round((attempts.filter((attempt) => attempt.correct).length / attempts.length) * 100) : 0; }
function formatDuration(seconds) {
  const mins = Math.max(0, Math.round((Number(seconds) || 0) / 60));
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)} hr ${mins % 60} min`;
}
function caseElapsed(id) { return hasStarted(id) ? Math.max(0, Math.floor((Date.now() - state.startedAt[id]) / 1000)) : 0; }
function caseScore(id, justSolved = false, reasoning = "", support = []) {
  const item = caseById(id); ensureCaseState(id);
  const reviewed = state.reviewed[id].length;
  const recognized = state.important[id].filter((evidenceId) => item.solution.coreEvidence.includes(evidenceId)).length;
  const meaningfulConnections = new Set(state.connections[id].filter((link) => link.suspectId === item.solution.connectionSuspect && item.solution.coreEvidence.includes(link.evidenceId)).map((link) => `${link.suspectId}:${link.evidenceId}`)).size;
  const evidenceBonus = justSolved && reviewed >= 3 && support.some((evidenceId) => item.solution.coreEvidence.includes(evidenceId)) ? 70 : 0;
  const reasoningBonus = evidenceBonus && reasoning.trim().length >= 70 ? 15 : 0;
  return reviewed * 10 + Math.min(recognized, 2) * 10 + Math.min(meaningfulConnections, 2) * 20 + evidenceBonus + reasoningBonus;
}
function earnedAchievements() {
  const totalReviewed = CASES.reduce((sum, item) => sum + reviewedCount(item.id), 0);
  const timelineVisits = CASES.reduce((sum, item) => sum + (state.timelineViewed[item.id] || []).length, 0);
  return {
    first: completedCount() >= 1,
    evidence: totalReviewed >= 10,
    timeline: timelineVisits >= 3,
    master: completedCount() >= CASES.length
  };
}
function progressPercent(id) {
  if (state.completed[id]) return 100;
  const reviewed = reviewedCount(id);
  return hasStarted(id) ? Math.min(85, 12 + Math.round((reviewed / 6) * 68) + Math.min(15, (state.connections[id] || []).length * 5)) : 0;
}
function nextCaseToOpen() {
  return CASES.find((item) => hasStarted(item.id) && !state.completed[item.id]) || CASES.find((item) => !state.completed[item.id]) || CASES[0];
}
function toast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  region.innerHTML = `<div class="toast" role="status">${esc(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { region.innerHTML = ""; }, 2700);
}
function icon(name) {
  const paths = {
    file: '<path d="M7 3.75h7l4 4v12.5H7z"/><path d="M14 3.75v4h4M9.5 12h6M9.5 15.5h6"/>',
    users: '<path d="M15.5 19v-1.4a3.1 3.1 0 0 0-3.1-3.1H6.6a3.1 3.1 0 0 0-3.1 3.1V19"/><circle cx="9.5" cy="7.5" r="3.4"/><path d="M16 4.4a3.4 3.4 0 0 1 0 6.5M20.5 19v-1.4a3.1 3.1 0 0 0-2.3-3"/>',
    evidence: '<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 11.5h6M9 15h3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.4 2"/>',
    link: '<path d="m9.5 14.5-1.2 1.2a3.2 3.2 0 0 1-4.5-4.5l3-3a3.2 3.2 0 0 1 4.5 0"/><path d="m14.5 9.5 1.2-1.2a3.2 3.2 0 0 1 4.5 4.5l-3 3a3.2 3.2 0 0 1-4.5 0M8.8 12h6.4"/>',
    note: '<path d="M5 4h14v13H9l-4 3z"/><path d="M8 8h8M8 11.5h8M8 15h4"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4 4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    spark: '<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    check: '<path d="m5 12.5 4.3 4L19 7"/>',
    fingerprint: '<path d="M12 3.5a8.5 8.5 0 0 0-8.5 8.5c0 2.8 1.1 4.6 2 6.1M12 7a5 5 0 0 0-5 5c0 2.1.7 3.7 1.5 5.2M12 10.5a1.5 1.5 0 0 0-1.5 1.5c0 3.3.7 5.5 1.5 7.5M12 3.5a8.5 8.5 0 0 1 8.5 8.5c0 2.8-1.1 4.6-2 6.1M12 7a5 5 0 0 1 5 5c0 2.1-.7 3.7-1.5 5.2M12 10.5a1.5 1.5 0 0 1 1.5 1.5c0 3.3-.7 5.5-1.5 7.5"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
}
function renderCaseCard(item, library = false) {
  const status = caseStatus(item.id);
  const actionLabel = status === "Not started" ? "Open file" : status === "Completed" ? "Review case" : "Resume case";
  const progress = progressPercent(item.id);
  return `<article class="case-card ${library ? "library-card" : ""}">
    <div class="case-card-top"><span class="case-number">${esc(item.number)} <span class="muted">/ TRACE DOSSIER</span></span><span class="tag ${status === "Completed" ? "tag-green" : status === "In progress" ? "tag-amber" : ""}">${status === "Not started" ? "Available" : esc(status)}</span></div>
    <h3>${esc(item.title)}</h3><p>${esc(item.short)}</p>
    <div class="case-meta"><span class="difficulty ${item.difficulty.toLowerCase()}">${esc(item.difficulty)} difficulty</span><span>·</span><span>${item.minutes} min</span><span>·</span><span>${item.evidence.length} evidence items</span></div>
    ${library ? `<div class="progress-meter" role="progressbar" aria-label="${esc(item.title)} progress" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>` : ""}
    <div class="case-card-bottom"><span class="status-text ${status === "Completed" ? "completed" : status === "In progress" ? "in-progress" : ""}">${esc(status)}</span><button class="button button-small" type="button" data-action="open-case" data-case="${item.id}">${actionLabel} <span aria-hidden="true">↗</span></button></div>
  </article>`;
}
function renderHome() {
  const featured = CASES[0];
  const next = nextCaseToOpen();
  const ongoing = CASES.filter((item) => hasStarted(item.id) && !state.completed[item.id]).length;
  return `<section class="hero" aria-labelledby="hero-heading">
    <div class="hero-copy"><p class="eyebrow">A reasoning lab for curious minds</p><h1 id="hero-heading">Think.<br>Connect.<br><em>Solve.</em></h1>
      <p class="hero-lede">Enter a world of fictional mysteries. Read the file, question the timeline, and follow the evidence until the story makes sense.</p>
      <div class="hero-actions"><button class="button button-primary" type="button" data-action="open-case" data-case="${next.id}">${ongoing ? "Resume investigation" : "Start investigation"} <span aria-hidden="true">↗</span></button><button class="button" type="button" data-action="navigate" data-view="cases">Explore cases <span aria-hidden="true">→</span></button></div>
      <div class="hero-footnote">${icon("fingerprint")} Fictional cases. Real reasoning. Your progress stays in this browser.</div>
    </div>
    <div class="hero-art" id="hero-art"><img id="hero-art-image" src="trace-hero.svg" alt="Illustrated investigator's desk with case folders and connected clues" loading="eager"><span class="hero-orbit" aria-hidden="true"></span>
      <div class="featured-case"><span class="mini-label">Featured file · ${esc(featured.number)}</span><h3>${esc(featured.title)}</h3><p>${esc(featured.short)}</p><div class="featured-case-row"><span>${esc(featured.difficulty)} · ${featured.minutes} min</span><span class="tag tag-violet">Open file</span></div></div>
      <div class="hero-art-caption"><div><strong>The case is never just one clue.</strong><span>Read between the lines. Follow the record.</span></div><span class="hero-index">TRACE / 001</span></div>
    </div>
  </section>
  <section class="stat-strip" aria-label="Your investigation summary">
    <div class="stat-item"><span class="stat-icon">${icon("file")}</span><span><strong class="stat-value">${String(CASES.length).padStart(2, "0")}</strong><span class="stat-label">Open case files</span></span></div>
    <div class="stat-item"><span class="stat-icon">${icon("target")}</span><span><strong class="stat-value">${String(completedCount()).padStart(2, "0")}</strong><span class="stat-label">Cases solved</span></span></div>
    <div class="stat-item"><span class="stat-icon">${icon("evidence")}</span><span><strong class="stat-value">${String(CASES.reduce((sum, item) => sum + reviewedCount(item.id), 0)).padStart(2, "0")}</strong><span class="stat-label">Clues reviewed</span></span></div>
    <div class="stat-item"><span class="stat-icon">${icon("spark")}</span><span><strong class="stat-value">${totalPoints()}</strong><span class="stat-label">Investigation points</span></span></div>
  </section>
  <section aria-labelledby="case-list-title"><div class="section-heading"><div><p class="eyebrow">The open files</p><h2 id="case-list-title">Choose a case to begin.</h2><p>Three fictional puzzles. Each file contains everything you need to reach a fair conclusion.</p></div><button class="text-link" type="button" data-action="navigate" data-view="cases">Browse all cases <span aria-hidden="true">→</span></button></div><div class="case-grid">${CASES.map((item) => renderCaseCard(item)).join("")}</div></section>
  <section class="how-section" aria-labelledby="how-title"><div class="how-intro"><p class="eyebrow">Method / 01—05</p><h2 id="how-title">Follow the evidence.</h2><p>Take your time. The details are already in the file.</p></div><ol class="steps-list"><li>Examine the case.</li><li>Review the suspects.</li><li>Analyze the evidence.</li><li>Connect the clues.</li><li>Make your deduction.</li></ol></section>
  <section class="home-lower"><div><h3>${ongoing ? "Your open file is waiting." : "Every answer leaves a trail."}</h3><p>${ongoing ? "Pick up where you left off; your notes and reviewed evidence are saved." : "Start with the case file. The rest is yours to uncover."}</p></div><button class="button button-primary" type="button" data-action="open-case" data-case="${next.id}">${ongoing ? "Resume case" : "Open the first file"} <span aria-hidden="true">↗</span></button></section>`;
}
function renderCases() {
  const filters = ["All", "Easy", "Medium", "Hard"];
  const visible = caseFilter === "All" ? CASES : CASES.filter((item) => item.difficulty === caseFilter);
  return `<header class="page-header"><div><p class="eyebrow">Case library / ${String(CASES.length).padStart(2, "0")} files</p><h1 class="page-title">The open cases.</h1><p>Each mystery is self-contained, fictional, and designed to be solved from the information in its file.</p></div><div class="page-header-actions"><span class="tag">${completedCount()} / ${CASES.length} solved</span></div></header>
    <div class="filter-row" role="group" aria-label="Filter cases by difficulty">${filters.map((filter) => `<button class="filter-button ${caseFilter === filter ? "is-active" : ""}" type="button" data-action="filter-cases" data-filter="${filter}" aria-pressed="${caseFilter === filter}">${filter === "All" ? "All difficulties" : `${filter} difficulty`}</button>`).join("")}</div>
    <section class="library-grid" aria-label="Mystery case files">${visible.map((item) => renderCaseCard(item, true)).join("")}</section>`;
}
function renderCaseFile(item) {
  return `<section class="panel panel-casefile" aria-labelledby="case-file-title"><div><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("file")}</span><div><h2 id="case-file-title">Case file</h2><p class="panel-subtitle">Incident summary and case parameters</p></div></div><span class="small-mono">${esc(item.number)} / ${esc(item.asset)}</span></div><p class="panel-subtitle" style="font-size:11px;line-height:1.75;color:#b0b1bf">${esc(item.description)}</p><div class="case-facts"><div class="fact-box"><span>Incident window</span><strong>${esc(item.incidentTime)}</strong></div><div class="fact-box"><span>Location</span><strong>${esc(item.location)}</strong></div><div class="fact-box"><span>Difficulty · Est.</span><strong>${esc(item.difficulty)} · ${item.minutes} min</strong></div></div></div><div class="objectives-box"><h3>Investigation objectives</h3><ul>${item.objectives.map((objective) => `<li>${esc(objective)}</li>`).join("")}</ul></div></section>`;
}
function renderSuspects(item) {
  return `<section class="panel panel-suspects" aria-labelledby="suspects-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("users")}</span><div><h2 id="suspects-title">Suspect profiles</h2><p class="panel-subtitle">Read each account; open a profile for the full statement.</p></div></div><span class="tag">${item.suspects.length} persons of interest</span></div><div class="suspect-grid">${item.suspects.map((suspect) => `<button type="button" class="suspect-card" data-action="open-suspect" data-suspect="${suspect.id}"><span class="suspect-top"><span class="avatar" aria-hidden="true">${esc(suspect.initials)}</span><span><span class="suspect-name">${esc(suspect.name)}</span><span class="suspect-role">${esc(suspect.role)}</span></span></span><span class="suspect-quote">“${esc(suspect.statement)}”</span><span class="suspect-open"><span>View complete profile</span><span aria-hidden="true">↗</span></span></button>`).join("")}</div></section>`;
}
function renderEvidence(item) {
  ensureCaseState(item.id);
  return `<section class="panel panel-evidence" aria-labelledby="evidence-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("evidence")}</span><div><h2 id="evidence-title">Evidence room</h2><p class="panel-subtitle">Open each item to inspect the complete record; choose which clues matter.</p></div></div><span class="tag tag-violet">${reviewedCount(item.id)} / ${item.evidence.length} reviewed</span></div><div class="evidence-grid">${item.evidence.map((evidence) => {
    const reviewed = state.reviewed[item.id].includes(evidence.id);
    const important = state.important[item.id].includes(evidence.id);
    return `<article class="evidence-card ${reviewed ? "is-reviewed" : ""}"><div class="evidence-meta"><span class="evidence-type">${esc(evidence.type)}</span><span class="review-state">${reviewed ? "Reviewed" : "Unreviewed"}</span></div><h3>${esc(evidence.title)}</h3><p>${esc(evidence.summary)}</p><div class="evidence-actions"><button type="button" class="button button-small" data-action="open-evidence" data-evidence="${evidence.id}">Open record <span aria-hidden="true">↗</span></button><button type="button" class="icon-button ${important ? "is-active" : ""}" data-action="toggle-important" data-evidence="${evidence.id}" aria-label="${important ? "Remove" : "Mark"} ${esc(evidence.title)} ${important ? "as an important clue" : "as important"}" aria-pressed="${important}" title="Mark as important clue">${important ? "★" : "☆"}</button></div></article>`;
  }).join("")}</div></section>`;
}
function renderTimeline(item) {
  ensureCaseState(item.id);
  return `<section class="panel panel-timeline" aria-labelledby="timeline-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("clock")}</span><div><h2 id="timeline-title">Timeline</h2><p class="panel-subtitle">Chronological event record · select an entry to examine the detail.</p></div></div><span class="tag">${item.timeline.length} events</span></div><ol class="timeline-track">${item.timeline.map((event) => `<li class="timeline-event ${event.contradiction ? "is-contradiction" : ""}"><button type="button" class="timeline-button" data-action="open-timeline" data-event="${event.id}"><span class="timeline-time">${esc(event.time)}</span><span class="timeline-title">${esc(event.title)}</span><span class="timeline-summary">${esc(event.summary)}</span></button></li>`).join("")}</ol></section>`;
}
function renderConnections(item) {
  ensureCaseState(item.id);
  const links = state.connections[item.id];
  return `<section class="panel panel-board" aria-labelledby="board-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("link")}</span><div><h2 id="board-title">Evidence connection board</h2><p class="panel-subtitle">Connect a person to a record and explain your reasoning.</p></div></div><span class="tag">${links.length} connection${links.length === 1 ? "" : "s"}</span></div>
    <div class="board-controls"><div><label class="field-label" for="link-suspect">Select a suspect</label><select class="form-control" id="link-suspect"><option value="">Choose a profile…</option>${item.suspects.map((suspect) => `<option value="${suspect.id}">${esc(suspect.name)}</option>`).join("")}</select></div><div><label class="field-label" for="link-evidence">Select evidence</label><select class="form-control" id="link-evidence"><option value="">Choose a record…</option>${item.evidence.map((evidence) => `<option value="${evidence.id}">${esc(evidence.title)}</option>`).join("")}</select></div><div class="board-explanation"><label class="field-label" for="link-reason">Why do they connect?</label><input class="form-control" id="link-reason" type="text" maxlength="150" placeholder="Add a short explanation…"></div><button class="button button-small" type="button" data-action="add-connection">＋ Add connection</button></div>
    <div class="connections-list" aria-live="polite">${links.length ? links.map((link) => {
      const suspect = suspectById(item, link.suspectId); const evidence = evidenceById(item, link.evidenceId);
      if (!suspect || !evidence) return "";
      return `<div class="connection-pair"><div class="connection-node"><small>Person</small><strong>${esc(suspect.name)}</strong></div><div class="connection-mid" aria-hidden="true"><span>↔</span></div><div class="connection-node"><small>Evidence</small><strong>${esc(evidence.title)}</strong></div><p class="connection-reason">${esc(link.reason)}</p><button type="button" class="connection-remove" data-action="remove-connection" data-link="${esc(link.id)}" aria-label="Remove connection between ${esc(suspect.name)} and ${esc(evidence.title)}">Remove link</button></div>`;
    }).join("") : `<div class="connection-empty">No links yet. Select a person and a record, then add your first connection.</div>`}</div></section>`;
}
function renderNotes(item) {
  ensureCaseState(item.id);
  const text = state.notes[item.id] || "";
  return `<section class="panel panel-notes" aria-labelledby="notes-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("note")}</span><div><h2 id="notes-title">Investigation notes</h2><p class="panel-subtitle">Your working theory is private to this browser.</p></div></div></div><label class="field-label" for="investigation-notes">Personal case notes</label><textarea class="form-control notes-textarea" id="investigation-notes" data-input="notes" data-case="${item.id}" maxlength="2500" placeholder="What stands out? Which accounts don't line up?">${esc(text)}</textarea><div class="notes-footer"><span class="save-indicator">Saved automatically</span><span>${text.length} / 2500</span></div></section>`;
}
function renderResult(item) {
  const submissions = state.submissions[item.id] || [];
  if (!submissions.length) return "";
  const latest = submissions[submissions.length - 1];
  const answer = item.answers.find((option) => option.id === latest.answerId);
  const evidenceNames = item.solution.coreEvidence.map((id) => evidenceById(item, id)).filter(Boolean).map((entry) => entry.title);
  const hasReviewGate = reviewedCount(item.id) >= 3 && latest.support.some((id) => item.solution.coreEvidence.includes(id));
  return `<div class="deduction-result ${latest.correct ? "is-correct" : ""}" role="status"><div class="result-topline"><span class="result-symbol" aria-hidden="true">${latest.correct ? "✓" : "!"}</span><h3>${latest.correct ? "The evidence supports your conclusion." : "That explanation does not fit the full record."}</h3></div>
    <p>${latest.correct ? `Your conclusion — <strong>${esc(answer ? answer.label : "selected explanation")}</strong> — matches the solution.` : `You selected <strong>${esc(answer ? answer.label : "an option")}</strong>. Review the revealed solution below, then try another conclusion if you wish.`}</p>
    <div class="solution-grid"><div class="solution-box"><strong>What happened</strong><p>${esc(item.solution.explanation)}</p></div><div class="solution-box"><strong>Contradictions that mattered</strong><p>${esc(item.solution.contradictions)}</p></div></div>
    <div class="solution-box" style="margin-top:9px"><strong>Most important evidence</strong><p>${esc(evidenceNames.join(" · "))}</p><div class="solution-evidence">${item.solution.coreEvidence.map((id) => `<span class="tag tag-violet">${esc(evidenceById(item, id)?.reviewedLabel || id)}</span>`).join("")}</div></div>
    ${latest.correct && !hasReviewGate ? `<p class="dialog-footer-note">You identified the answer, but the deduction bonus is locked until you review at least three records and cite a supporting clue. Your clue, clue-tag, and connection points still count.</p>` : ""}
    <span class="result-score">${state.scores[item.id] || 0} current case points · ${latest.correct ? "Case solved" : `${submissions.length} attempt${submissions.length === 1 ? "" : "s"}`}</span>
    ${latest.correct ? `<p class="dialog-footer-note">${esc(item.solution.hint)} ${state.completed[item.id] ? "Your solved file is saved." : "Your solved file is saved to My Progress."}</p>` : `<div style="margin-top:11px"><button type="button" class="button button-small" data-action="retry-deduction">Try another conclusion <span aria-hidden="true">→</span></button></div>`}
  </div>`;
}
function renderDeduction(item) {
  ensureCaseState(item.id);
  const draft = state.drafts[item.id];
  const latest = (state.submissions[item.id] || []).at(-1);
  const disabled = !draft.answerId || draft.support.length === 0;
  return `<section class="panel panel-deduction" aria-labelledby="deduction-title"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("target")}</span><div><h2 id="deduction-title">Make your deduction</h2><p class="panel-subtitle">Choose the person or explanation that best fits, then cite the evidence behind it.</p></div></div>${state.completed[item.id] ? `<span class="tag tag-green">Case solved</span>` : `<span class="tag">${(state.submissions[item.id] || []).length} submissions</span>`}</div>
    <div class="deduction-layout"><div><p class="deduction-label">Who—or what—best explains the evidence?</p><div class="answer-options" role="radiogroup" aria-label="Select your conclusion">${item.answers.map((answer) => `<button type="button" role="radio" aria-checked="${draft.answerId === answer.id}" class="answer-option ${draft.answerId === answer.id ? "is-selected" : ""}" data-action="select-answer" data-answer="${answer.id}">${esc(answer.label)}</button>`).join("")}</div><label class="field-label" for="deduction-reasoning" style="margin-top:14px">Your reasoning <span class="muted">(optional; a clear explanation earns a bonus)</span></label><textarea class="form-control reasoning-input" id="deduction-reasoning" data-input="reasoning" data-case="${item.id}" maxlength="600" placeholder="Explain how the clues fit together…">${esc(draft.reasoning)}</textarea><div class="notes-footer"><span>Reason from the case file; there's no trick information outside it.</span><span id="reason-count">${draft.reasoning.length} / 600</span></div></div>
      <div><p class="deduction-label">Select the evidence that supports your conclusion <span class="muted">(at least one required)</span></p><ul class="support-list">${item.evidence.map((evidence) => `<li><label class="support-choice"><input type="checkbox" data-change="support-evidence" data-case="${item.id}" data-evidence="${evidence.id}" ${draft.support.includes(evidence.id) ? "checked" : ""}><span>${esc(evidence.title)}</span></label></li>`).join("")}</ul><div class="objectives-box" style="margin-top:17px"><h3>Scoring note</h3><ul><li>Reviewed evidence earns points; guessing without reading the file does not earn the solution bonus.</li><li>Identify clues and build accurate connections for additional points.</li></ul></div></div></div>
    <div class="deduction-bottom"><p class="deduction-hint">Your answer is checked against the case records. The solution remains hidden until you submit.</p><button type="button" class="button button-primary" data-action="submit-deduction" ${disabled ? "disabled aria-disabled=\"true\"" : ""}>${latest?.correct ? "Submit another conclusion" : "Submit deduction"} <span aria-hidden="true">↗</span></button></div>
    ${renderResult(item)}</section>`;
}
function renderInvestigation(item) {
  activeCaseId = item.id; ensureCaseState(item.id);
  const elapsed = caseElapsed(item.id);
  return `<div class="case-workspace"><button type="button" class="back-link" data-action="navigate" data-view="cases"><span aria-hidden="true">←</span> Back to case library</button>
    <header class="case-workspace-header"><div><p class="eyebrow">${esc(item.number)} / Active investigation</p><h1>${esc(item.title)}</h1><p>${esc(item.short)}</p><div class="case-head-tags"><span class="tag ${state.completed[item.id] ? "tag-green" : "tag-violet"}">${esc(caseStatus(item.id))}</span><span class="tag">${esc(item.difficulty)} · ${item.minutes} min</span><span class="tag">${esc(item.location)}</span></div></div><div class="case-heading-controls"><button type="button" class="button button-small" data-action="navigate" data-view="progress">My progress <span aria-hidden="true">↗</span></button></div></header>
    <div class="workspace-stats" aria-label="Current case progress"><span class="workspace-stat">${icon("evidence")} <strong>${reviewedCount(item.id)} / ${item.evidence.length}</strong> evidence reviewed</span><span class="workspace-stat">${icon("link")} <strong>${state.connections[item.id].length}</strong> connections</span><span class="workspace-stat">${icon("clock")} <strong>${formatDuration(elapsed)}</strong> in file</span><span class="workspace-stat">${icon("spark")} <strong>${state.scores[item.id] || 0}</strong> points</span></div>
    <div class="workspace-grid">${renderCaseFile(item)}${renderSuspects(item)}${renderEvidence(item)}${renderTimeline(item)}${renderConnections(item)}${renderNotes(item)}${renderDeduction(item)}</div>
  </div>`;
}
function renderProgress() {
  const completedCases = CASES.filter((item) => state.completed[item.id]);
  const inProgress = CASES.filter((item) => hasStarted(item.id) && !state.completed[item.id]).length;
  const reviewTotal = CASES.reduce((sum, item) => sum + reviewedCount(item.id), 0);
  const averageSeconds = completedCases.length ? completedCases.reduce((sum, item) => sum + (state.completed[item.id].elapsedSeconds || 0), 0) / completedCases.length : 0;
  const achievements = earnedAchievements();
  const achievementData = [
    ["first", "First Case Solved", "Complete your first investigation."],
    ["evidence", "Evidence Expert", "Review at least 10 evidence records."],
    ["timeline", "Timeline Detective", "Open at least 3 timeline events."],
    ["master", "Master Investigator", "Solve all three open cases."]
  ];
  return `<header class="page-header"><div><p class="eyebrow">Investigator dossier / Personal record</p><h1 class="page-title">My progress.</h1><p>Your working files, achievements, and investigation record stay in this browser.</p></div><div class="page-header-actions"><span class="tag tag-violet">${totalPoints()} total points</span></div></header>
    <section class="metric-grid" aria-label="Investigation statistics"><article class="metric-card"><span>Completed cases</span><strong>${completedCount()} / ${CASES.length}</strong><small>${inProgress} currently in progress</small></article><article class="metric-card"><span>Total investigation points</span><strong>${totalPoints()}</strong><small>Earned from reviewed clues and sound reasoning</small></article><article class="metric-card"><span>Accuracy rate</span><strong>${allAttempts().length ? `${accuracy()}%` : "—"}</strong><small>${allAttempts().length} deduction submission${allAttempts().length === 1 ? "" : "s"}</small></article><article class="metric-card"><span>Average solving time</span><strong>${completedCases.length ? formatDuration(averageSeconds) : "—"}</strong><small>${completedCases.length ? "Across solved cases" : "Solve a case to record a time"}</small></article></section>
    <div class="progress-columns"><section class="panel"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("file")}</span><div><h2>Case record</h2><p class="panel-subtitle">Resume an open investigation or review a solved file.</p></div></div><span class="tag">${reviewTotal} clues reviewed</span></div><div class="progress-case-list">${CASES.map((item) => `<article class="progress-case-row"><div style="min-width:0;flex:1"><h3>${esc(item.number)} · ${esc(item.title)}</h3><p><span class="status-text ${caseStatus(item.id) === "Completed" ? "completed" : caseStatus(item.id) === "In progress" ? "in-progress" : ""}">${esc(caseStatus(item.id))}</span> · ${reviewedCount(item.id)} clues · ${state.scores[item.id] || 0} pts</p><div class="progress-meter" style="margin:9px 0 0"><span style="width:${progressPercent(item.id)}%"></span></div></div><button class="button button-small" type="button" data-action="open-case" data-case="${item.id}">${state.completed[item.id] ? "Review" : hasStarted(item.id) ? "Resume" : "Open"} <span aria-hidden="true">↗</span></button></article>`).join("")}</div></section>
      <section class="panel"><div class="panel-header"><div class="panel-title-wrap"><span class="panel-icon">${icon("spark")}</span><div><h2>Achievements</h2><p class="panel-subtitle">Earned through deliberate investigation.</p></div></div></div><div class="achievement-grid">${achievementData.map(([key, title, description]) => `<article class="achievement ${achievements[key] ? "is-earned" : ""}"><span class="achievement-mark" aria-hidden="true">${achievements[key] ? "✦" : "·"}</span><h3>${title}</h3><p>${description}</p><span class="achievement-status">${achievements[key] ? "Earned" : "Not yet earned"}</span></article>`).join("")}</div></section></div>
    <section class="progress-reset"><p>Reset removes TRACE notes, reviews, scores, and completions saved in this browser.</p><button type="button" class="button button-danger button-small" data-action="reset-progress">Reset all progress</button></section>`;
}
function renderAbout() {
  return `<header class="page-header"><div><p class="eyebrow">About TRACE / The investigation lab</p><h1 class="page-title">Reasoning over guesswork.</h1><p>A quiet space to examine details, connect what belongs together, and arrive at a conclusion you can explain.</p></div></header>
    <div class="about-grid"><section class="about-copy"><h2>Every mystery has a fair answer.</h2><p>TRACE is a fictional detective-style reasoning experience. Each case file contains its own statements, records, evidence and timeline. There are no hidden facts, real people, or dangerous scenarios—just harmless mysteries built to reward careful reading.</p><p>Your progress, private notes, and case history are stored locally in your browser. There is no account, backend, or external AI service.</p><ul class="about-list"><li>Read every account before forming a theory.</li><li>Use the timeline to compare records and statements.</li><li>Make links only when you can explain why they fit.</li><li>Submit a conclusion when you are ready; solutions are revealed after submission.</li></ul><div style="margin-top:20px"><button type="button" class="button button-primary" data-action="navigate" data-view="cases">Explore the cases <span aria-hidden="true">↗</span></button></div></section><aside class="about-note"><span class="quote-mark" aria-hidden="true">“</span><blockquote>Evidence doesn't tell you what to think. It tells you what to check next.</blockquote><cite>TRACE FIELD NOTE / 001</cite></aside></div>`;
}
function renderApp() {
  const app = document.getElementById("app");
  if (!app) return;
  if (activeView === "investigation" && !caseById(activeCaseId)) activeView = "home";
  const views = { home: renderHome, cases: renderCases, progress: renderProgress, about: renderAbout };
  app.innerHTML = activeView === "investigation" ? renderInvestigation(caseById(activeCaseId)) : (views[activeView] || renderHome)();
  document.querySelectorAll("[data-nav]").forEach((button) => {
    const selectedView = activeView === "investigation" ? "cases" : activeView;
    const active = button.dataset.nav === selectedView;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page"); else button.removeAttribute("aria-current");
  });
  const headerLabel = document.getElementById("header-cta-label");
  if (headerLabel) headerLabel.textContent = CASES.some((item) => hasStarted(item.id) && !state.completed[item.id]) ? "Resume a case" : "Open a case";
  const image = document.getElementById("hero-art-image");
  if (image) {
    image.addEventListener("error", () => { if (image.dataset.fallback !== "yes") { image.dataset.fallback = "yes"; image.src = "trace-hero.svg"; } }, { once: true });
    if ((window.location?.hostname || "").endsWith(".manus.computer")) image.src = "/manus-storage/public/async-images/oONPNtg721MsujPC5p9xIj/image-1.webp";
  }
}
function navigate(view) {
  menuOpen = false;
  const nav = document.querySelector(".top-nav"); if (nav) nav.classList.remove("is-open");
  const toggle = document.querySelector(".mobile-menu-toggle"); if (toggle) toggle.setAttribute("aria-expanded", "false");
  if (view !== "investigation") activeView = view;
  renderApp();
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
function openCase(id) {
  const item = caseById(id);
  if (!item) { toast("That case file could not be found."); return; }
  ensureCaseState(id);
  if (!state.startedAt[id]) state.startedAt[id] = Date.now();
  activeCaseId = id; activeView = "investigation";
  persist(); renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function openDialog(title, kicker, body, detail = "", action = "") {
  const dialog = document.getElementById("detail-dialog");
  const content = document.getElementById("dialog-content");
  if (!dialog || !content) return;
  if (dialog.open) dialog.close();
  content.innerHTML = `<div class="dialog-topline"><div><span class="dialog-kicker">${esc(kicker)}</span><h2 class="dialog-title" id="dialog-title">${esc(title)}</h2></div><button type="button" class="dialog-close" data-action="close-dialog" aria-label="Close dialog">×</button></div><p class="dialog-body">${esc(body)}</p>${detail ? `<div class="dialog-detail">${esc(detail)}</div>` : ""}${action}<div class="dialog-actions"><button type="button" class="button button-small" data-action="close-dialog">Close file</button></div>`;
  dialog.showModal();
}
function openSuspect(suspectId) {
  const item = caseById(activeCaseId); const suspect = item && suspectById(item, suspectId);
  if (!suspect) return;
  openDialog(suspect.name, `${item.number} / Suspect profile`, `${suspect.role}\nRelationship to the case: ${suspect.relation}\n\nStatement or alibi: “${suspect.statement}”`, suspect.detail);
}
function openEvidence(evidenceId) {
  const item = caseById(activeCaseId); const evidence = item && evidenceById(item, evidenceId);
  if (!evidence) return;
  const reviewed = state.reviewed[item.id].includes(evidence.id);
  const action = `<div class="dialog-actions"><button type="button" class="button ${reviewed ? "" : "button-primary"} button-small" data-action="mark-reviewed" data-evidence="${evidence.id}" ${reviewed ? "disabled" : ""}>${reviewed ? "✓ Reviewed" : "Mark as reviewed"}</button></div>`;
  openDialog(evidence.title, `${item.number} / ${evidence.type}`, evidence.summary, evidence.full, action);
}
function openTimeline(eventId) {
  const item = caseById(activeCaseId); const event = item && item.timeline.find((entry) => entry.id === eventId);
  if (!event) return;
  ensureCaseState(item.id);
  if (!state.timelineViewed[item.id].includes(event.id)) state.timelineViewed[item.id].push(event.id);
  persist(); openDialog(event.title, `${item.number} / Timeline · ${event.time}`, event.summary, event.detail);
}
function recomputeScore(id) {
  const correctSubmission = [...(state.submissions[id] || [])].reverse().find((attempt) => attempt.correct);
  state.scores[id] = caseScore(id, Boolean(correctSubmission), correctSubmission?.reasoning || "", correctSubmission?.support || []);
}
function handleClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "navigate") { navigate(target.dataset.view); return; }
  if (action === "open-case") { openCase(target.dataset.case); return; }
  if (action === "start-investigation") { openCase(nextCaseToOpen().id); return; }
  if (action === "toggle-menu") {
    menuOpen = !menuOpen; document.querySelector(".top-nav")?.classList.toggle("is-open", menuOpen); target.setAttribute("aria-expanded", String(menuOpen)); target.setAttribute("aria-label", menuOpen ? "Close navigation" : "Open navigation"); return;
  }
  if (action === "filter-cases") { caseFilter = target.dataset.filter || "All"; renderApp(); return; }
  if (action === "open-suspect") { openSuspect(target.dataset.suspect); return; }
  if (action === "open-evidence") { openEvidence(target.dataset.evidence); return; }
  if (action === "open-timeline") { openTimeline(target.dataset.event); return; }
  if (action === "close-dialog") { document.getElementById("detail-dialog")?.close(); return; }
  if (action === "mark-reviewed") {
    const item = caseById(activeCaseId); const evidenceId = target.dataset.evidence;
    if (item && !state.reviewed[item.id].includes(evidenceId)) { state.reviewed[item.id].push(evidenceId); recomputeScore(item.id); persist(); renderApp(); openEvidence(evidenceId); toast("Evidence marked as reviewed. +10 points"); }
    return;
  }
  if (action === "toggle-important") {
    const item = caseById(activeCaseId); if (!item) return;
    const ids = state.important[item.id]; const evidenceId = target.dataset.evidence;
    const index = ids.indexOf(evidenceId); if (index >= 0) ids.splice(index, 1); else ids.push(evidenceId);
    recomputeScore(item.id); persist(); renderApp(); toast(index >= 0 ? "Clue removed from your priority list." : "Clue added to your priority list."); return;
  }
  if (action === "add-connection") {
    const item = caseById(activeCaseId); if (!item) return;
    const suspectId = document.getElementById("link-suspect")?.value;
    const evidenceId = document.getElementById("link-evidence")?.value;
    const reason = document.getElementById("link-reason")?.value.trim() || "";
    if (!suspectId || !evidenceId || reason.length < 8) { toast("Choose a suspect, choose evidence, and add a short explanation (at least 8 characters)."); return; }
    if (state.connections[item.id].some((link) => link.suspectId === suspectId && link.evidenceId === evidenceId)) { toast("That suspect is already connected to this evidence."); return; }
    state.connections[item.id].push({ id: `link-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`, suspectId, evidenceId, reason });
    recomputeScore(item.id); persist(); renderApp(); toast("Connection added to the board."); return;
  }
  if (action === "remove-connection") {
    const item = caseById(activeCaseId); if (!item) return;
    state.connections[item.id] = state.connections[item.id].filter((link) => link.id !== target.dataset.link);
    recomputeScore(item.id); persist(); renderApp(); toast("Connection removed."); return;
  }
  if (action === "select-answer") {
    const item = caseById(activeCaseId); if (!item) return;
    state.drafts[item.id].answerId = target.dataset.answer; persist(); renderApp(); return;
  }
  if (action === "submit-deduction") { submitDeduction(); return; }
  if (action === "retry-deduction") {
    const item = caseById(activeCaseId); if (!item) return;
    state.drafts[item.id] = { answerId: "", support: [], reasoning: "" }; persist(); renderApp(); toast("Choose a new conclusion and the evidence that supports it."); document.getElementById("deduction-title")?.scrollIntoView({ behavior: "smooth", block: "start" }); return;
  }
  if (action === "reset-progress") {
    const confirmed = window.confirm("Reset all TRACE progress in this browser? This permanently removes saved notes, evidence reviews, connections, scores, and case completions.");
    if (!confirmed) return;
    state = emptyState(); activeCaseId = null; activeView = "progress"; caseFilter = "All"; persist(); renderApp(); toast("All saved investigation progress has been reset."); return;
  }
}
function handleInput(event) {
  const target = event.target;
  const caseId = target.dataset.case;
  if (!caseId) return;
  ensureCaseState(caseId);
  if (target.dataset.input === "notes") {
    state.notes[caseId] = target.value; persist();
    const counter = target.parentElement?.querySelector(".notes-footer span:last-child");
    if (counter) counter.textContent = `${target.value.length} / 2500`;
  } else if (target.dataset.input === "reasoning") {
    state.drafts[caseId].reasoning = target.value; persist();
    const counter = document.getElementById("reason-count"); if (counter) counter.textContent = `${target.value.length} / 600`;
  }
}
function handleChange(event) {
  const target = event.target;
  if (target.dataset.change !== "support-evidence") return;
  const caseId = target.dataset.case; ensureCaseState(caseId);
  const ids = state.drafts[caseId].support;
  if (target.checked && !ids.includes(target.dataset.evidence)) ids.push(target.dataset.evidence);
  if (!target.checked) state.drafts[caseId].support = ids.filter((id) => id !== target.dataset.evidence);
  const submitButton = document.querySelector('[data-action="submit-deduction"]');
  if (submitButton) {
    const disabled = !state.drafts[caseId].answerId || state.drafts[caseId].support.length === 0;
    submitButton.disabled = disabled;
    if (disabled) submitButton.setAttribute("aria-disabled", "true"); else submitButton.removeAttribute("aria-disabled");
  }
  persist();
}
function submitDeduction() {
  const item = caseById(activeCaseId); if (!item) return;
  const draft = state.drafts[item.id];
  if (!draft.answerId || !draft.support.length) { toast("Select a conclusion and at least one supporting evidence item before submitting."); return; }
  const correct = draft.answerId === item.solution.answerId;
  const score = caseScore(item.id, correct, draft.reasoning, draft.support);
  const submission = { answerId: draft.answerId, support: [...draft.support], reasoning: draft.reasoning, correct, reviewedCount: reviewedCount(item.id), score, submittedAt: Date.now() };
  state.submissions[item.id].push(submission);
  if (correct && !state.completed[item.id]) state.completed[item.id] = { completedAt: Date.now(), elapsedSeconds: caseElapsed(item.id) };
  recomputeScore(item.id);
  persist(); renderApp();
  toast(correct ? "Conclusion recorded. Case added to My Progress." : "Conclusion recorded. Review the solution and try again.");
  window.setTimeout(() => document.querySelector(".deduction-result")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
}

document.body.addEventListener("click", handleClick);
document.body.addEventListener("input", handleInput);
document.body.addEventListener("change", handleChange);
document.addEventListener("click", (event) => {
  const dialog = document.getElementById("detail-dialog");
  if (event.target === dialog && dialog.open) dialog.close();
});
renderApp();
