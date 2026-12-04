# SmartRunway / RunwayIQ — Technical Handover & Codebase Audit

> **Audit Scope & Verification Notice:**
> - **Local Codebase:** Fully inspected recursively across all HTML, CSS, JS, Markdown, and test files. All 5 Node.js engine/unit test suites were executed and passed.
> - **Live Application (`https://06jugaadexe.vercel.app/`):** **Unverified.** The browser subagent could not connect to Google Chrome because Chrome remote debugging was unavailable (`DevToolsActivePort` ENOENT). Live UI behavior, visual rendering, and any differences between `https://06jugaadexe.vercel.app/` and the local source code are therefore marked **Unverified**.
> - **Naming Discrepancy:** The handover prompt refers to the project as **SmartRunway**, whereas the entire local codebase, `index.html`, `login.html`, `README.md`, and `docs/` identify the application as **RunwayIQ** (and `README.md` links to `https://runwayiq-xi.vercel.app/`).

---

## 1. Executive Summary

**RunwayIQ** is a client-side, deterministic single-runway sequencing and operations simulator built with plain **HTML5, CSS3, and vanilla ES5-style JavaScript** (no frameworks, no bundler, no `package.json`, no backend, and no browser storage).

The application models a single shared runway (`09` / `27`) with mixed arrivals (`LAND`) and departures (`TAKEOFF`) across four wake-turbulence classes (`LIGHT`, `MEDIUM`, `HEAVY`, `SUPER`). Its core scheduling engine (`engine/scheduler.js`, `engine/priority.js`, `engine/fuel.js`) enforces:
- Non-overlapping whole-minute runway slots with wake-turbulence separation gaps.
- Strict safety priority tiers (`MAYDAY` > `MEDICAL` > `MAYDAY_FUEL` > `OVERWAIT_TAKEOFF` > `NORMAL`).
- Reserve-protection lookahead so routine or overdue-departure traffic cannot push a feasible landing below its fuel reserve.
- Plain-language slot explanations (*Why this slot?*) and multi-strategy comparisons (`FCFS` vs `LANDINGS_FIRST` vs `RUNWAYIQ`).

All application state lives in memory (`RunwayIQ.OP_STATE`, `RunwayIQ.CURRENT_DEMO_SESSION`, `RunwayIQ.DEMO_AUDIT_LOG`) and resets on page reload.

---

## 2. Technology Stack

| Layer | Technology | Details |
|---|---|---|
| Markup | Plain HTML5 | `index.html`, `login.html` |
| Styling | Plain CSS3 | 4 stylesheets (`styles.css`, `features.css`, `insights.css`, `views.css`) using CSS custom properties, Flexbox, Grid, and `@media` queries |
| Logic | Vanilla JavaScript (ES5-compatible) | Classic `<script>` tags attaching to global `var RunwayIQ = RunwayIQ || {};` namespace |
| Build / Package Manager | None | No `package.json`, no `node_modules`, no bundler, no transpiler |
| Backend / Database / Storage | None | 100% in-memory; no `fetch`/`XHR`, no `localStorage`/`sessionStorage`, no cookies |
| Testing | Node.js stdin concatenation + manual UI checklist | 5 Node test suites in `tests/*.js` + `tests/ui-checklist.md` |
| Hosting | Vercel (static) | No `vercel.json`; served directly as static files |

---

## 3. Complete Folder and File Structure

```text
06_Jugaad.exe/
├── index.html                  # Main SPA shell: login overlay, Pilot view, Flow Board, Queue, Alerts, Analytics, Emergency watch, Radar, Session audit
├── login.html                  # Static informational page ("About demo sign-in")
├── README.md                   # Project overview, demo logins, local Node test commands, course references
├── css/
│   ├── styles.css              # Core theme tokens, header, KPIs, Flow Board, cards, fuel bars, focus/accessibility, responsive rules
│   ├── features.css            # Login screen, Pilot panel, Operations tabs/forms, Why panel, Alerts, Audit panel
│   ├── insights.css            # Why-score bar styles + orphaned #strategy-panel styles
│   └── views.css               # View navigation shell, Queue simulation panel, Radar scope, Emergency watch table, bar charts
├── engine/
│   ├── config.js               # RunwayIQ.CONFIG: SIM start, slot durations, wake gaps, fuel reserves, holding rates, priority weights/tiers
│   ├── utils.js                # Cloning, time formatting/parsing, wake gap/duration/reserve lookup, sorting
│   ├── fuel.js                 # Fuel burn over SIM time, fuel status (OK/WATCH/MIN FUEL/MAYDAY FUEL), diversion reachability, holding cost
│   ├── priority.js             # Priority tiers, ordinary score breakdown, candidate comparison, reserve-loss tie-breaking
│   ├── scheduler.js            # RunwayIQ.scheduleFlights, closure handling, override constraints, FCFS/LANDINGS_FIRST/RUNWAYIQ selection
│   ├── comparator.js           # RunwayIQ.compareStrategies across FCFS, LANDINGS_FIRST, RUNWAYIQ
│   ├── traffic.js              # Deterministic LCG PRNG, generateTraffic, generateNamedTraffic, makeRandomFlightInput
│   ├── baseline.js             # RunwayIQ.BASELINE (14:00:00 SIM, LH760 active slot, 7 initial flights)
│   └── board-state.js          # RunwayIQ.createBoardState & getBoardAlerts: projects schedule into UI-ready board snapshot
├── js/
│   ├── auth/
│   │   ├── roles.js            # DEMO_USERS, ROLE_PERMISSIONS, STAFF_ACTION_LEVELS, authenticateDemoUser, canRole
│   │   └── session.js          # In-memory CURRENT_DEMO_SESSION (startDemoSession, getDemoSession, endDemoSession)
│   ├── data/
│   │   └── store.js            # In-memory DEMO_AUDIT_LOG (recordDemoAudit, recordDemoSimStep, getDemoAuditLog)
│   ├── operations.js           # OP_STATE, replanOperations, flight/closure/override/alert actions, report export, form bindings
│   ├── views.js                # Multi-view switcher & renderers (Queue, Alerts, Analytics, Emergency watch, Radar, Runway strip)
│   ├── simulator.js            # Live Queue simulation stats, movement log, queue move badges, auto-traffic, #queue-sim controls
│   └── app.js                  # Board rendering, Pilot summary, Audit panel, Login/Logout, Play/Pause timer, initializeBoard()
├── docs/
│   ├── course-audit.md         # Audit of HTML/CSS/JS constructs against permitted course lessons
│   ├── decisions.md            # Stage 0–6 architectural and scope decisions
│   ├── demo-script.md          # 5-minute presentation script across roles
│   └── engine-walkthrough.md   # Worked examples of slot math, fuel rules, and priority tiers
└── tests/
    ├── assert.js               # Minimal assertion library for Node test runs
    ├── stage1.test.js          # 12 tests for scheduler, fuel, priority, traffic, reserve lookahead
    ├── stage1-demo.js          # CLI demo runner for baseline schedule and strategy comparison
    ├── edge-cases.js           # Scheduler edge checks (active slot, immutability, availability boundary)
    ├── board-state.test.js     # 8 tests for board-state projection, BA118, closures, overrides, strategy metrics
    ├── audit.test.js           # Tests for in-memory audit log collapsing and copying
    ├── stage6.test.js          # 6 tests for demo auth, pilot logins, named traffic, random flight input
    └── ui-checklist.md         # Manual browser verification checklist
```

---

## 4. Application Architecture

### Entry Point & Startup
1. The browser loads `index.html`.
2. Classic `<script>` tags at the bottom of `index.html` (lines 703–718) load in strict dependency order:
   `engine/config.js` → `engine/utils.js` → `engine/fuel.js` → `engine/priority.js` → `engine/scheduler.js` → `engine/comparator.js` → `engine/traffic.js` → `engine/baseline.js` → `engine/board-state.js` → `js/auth/roles.js` → `js/auth/session.js` → `js/data/store.js` → `js/operations.js` → `js/views.js` → `js/simulator.js` → `js/app.js`.
3. `js/app.js` immediately invokes `RunwayIQ.initializeBoard()` (line 722):
   - Sets `RunwayIQ.BOARD_SIM_TIME = RunwayIQ.BASELINE.simTimeSec` (`14:00:00`, i.e., `50400`s).
   - Sets `RunwayIQ.BOARD_RUNWAY_DIRECTION = "09"`.
   - Calls `RunwayIQ.initializeOperations(...)` to schedule `RunwayIQ.BASELINE.flights` around `LH760`.
   - Calls `RunwayIQ.renderCurrentBoard()` to project and render the initial snapshot.
   - Binds all event listeners: `bindLoginForm()`, `handleDemoSignOut()`, `handleSimulationPlay()`, `initializeViews()`, `initializeSimulator()`, `handleDemoSimulationStep()`, and `initializeStage4Controls()`.
   - Calls `RunwayIQ.renderRoleInterface()` (starts signed out, showing `#login-screen` via `body.is-signed-out`) and `RunwayIQ.renderPlayState()`.

### Navigation & Multi-View Model
- **Sign-in Overlay (`#login-screen`):** Shown when `body.is-signed-out` is active. Signing in removes `is-signed-out` and reveals either `#pilot-summary` (for `Pilot`) or `#board-dashboard` (for `ATCO`/`Admin`).
- **View Switcher (`#view-nav` in `js/views.js`):** Toggles `.is-hidden` across 6 views inside `.view-stack`:
  1. `view-board` (Flow Board)
  2. `view-queue` (Queue & Live Simulation)
  3. `view-alerts` (Alerts & Advisories)
  4. `view-analytics` (Operations Analytics)
  5. `view-emergency` (Emergency Watch — ATCO/Admin only)
  6. `view-radar` (Approach Radar)
- **Operations Tabs (`#ops-tabs` in `js/operations.js`):** Within `view-board`, toggles 5 sub-panels (`add-plane-panel`, `flight-action-panel`, `alerts-panel`, `why-panel`, `runway-control-panel`).

---

## 5. Page-by-Page Feature Inventory

> **Note:** All features below were traced in the local source code (`index.html`, `login.html`, `js/*.js`). Live runtime verification on `https://06jugaadexe.vercel.app/` is **Unverified** due to Chrome DevTools connection failure.

| Page / View | Intended Functionality | Implementing Files & Functions | Status |
|---|---|---|---|
| **Sign-In Screen** (`#login-screen`) | Role buttons (`Pilot`, `ATCO`, `Admin`), dynamic flight selector for Pilot, credential auto-fill, form validation | `index.html:13-58`, `js/app.js` (`selectLoginRole`, `renderLoginFlights`, `fillLoginCredentials`, `bindLoginForm`), `js/auth/roles.js` (`authenticateDemoUser`) | Code verified; live UI **Unverified** |
| **About Sign-In** (`login.html`) | Static explanation of demo accounts and link back to `index.html` | `login.html` | Code verified; live UI **Unverified** |
| **Pilot Summary** (`#pilot-summary`) | Displays assigned flight's slot, countdown, current/projected fuel, reserve, and `MAYDAY`/`MEDICAL` emergency form | `index.html:78-126`, `js/app.js` (`renderPilotSummary`), `js/operations.js` (`declareOperationEmergency`) | Code verified; live UI **Unverified** |
| **Flow Board** (`#view-board`) | Sim clock + Admin step/play controls, 4 KPIs, Runway strip + current/upcoming slots, Operations tools (Add flight, Action, Alerts, Why, Runway), Sequence guide | `index.html:135-447`, `js/app.js` (`renderBoardState`, `renderRunwayTimeline`), `js/views.js` (`renderRunwayStrip`), `js/operations.js` (`initializeStage4Controls`) | Code verified; live UI **Unverified** |
| **Queue View** (`#view-queue`) | Live simulation panel (Start/Pause, 1x/5x/20x, Reset, Random flights, Auto traffic, Movement log), search/filter/sort, Landing & Takeoff queues, Flight detail panel | `index.html:449-560`, `js/views.js` (`renderQueueView`, `filterQueueFlights`, `renderFlightDetail`), `js/simulator.js` (`renderQueueSimulation`, `trackSimulationEvents`) | Code verified; live UI **Unverified** |
| **Alerts View** (`#view-alerts`) | Severity summary chips, severity/open filters, "Acknowledge all shown", sortable alert list | `index.html:562-588`, `js/views.js` (`renderAlertsView`, `acknowledgeShownAlerts`), `js/operations.js` (`getOperationAlerts`, `acknowledgeOperationAlert`) | Code verified; live UI **Unverified** |
| **Analytics View** (`#view-analytics`) | 5 CSS bar charts: Queue mix, Aircraft size, Projected wait, Fuel margin above reserve, Average projected wait by strategy (`FIFO` vs `Landings first` vs `RunwayIQ`) | `index.html:590-618`, `js/views.js` (`renderAnalyticsView`, `renderBarChart`), `engine/comparator.js` (`compareStrategies`) | Code verified; live UI **Unverified** |
| **Emergency Watch** (`#view-emergency`) | ATCO/Admin-only KPIs (Critical, Warning, Lowest margin, Declared emergencies) + table of landings sorted by fuel margin | `index.html:620-649`, `js/views.js` (`renderEmergencyView`) | Code verified; live UI **Unverified** |
| **Approach Radar** (`#view-radar`) | 2D ring scope (15/30/45/60m) with deterministic blip angles, ground departures list, selected flight details | `index.html:651-677`, `js/views.js` (`renderRadarView`, `getRadarDirection`) | Code verified; live UI **Unverified** |
| **Session Audit** (`#audit-panel`) | Admin-only action log with SIM timestamps + `.txt` session report download | `index.html:681-696`, `js/app.js` (`renderAuditPanel`), `js/data/store.js`, `js/operations.js` (`downloadSessionReport`, `buildSessionReportText`) | Code verified; live UI **Unverified** |

---

## 6. Role and Permission Breakdown

Defined in `js/auth/roles.js` (`DEMO_USERS`, `ROLE_PERMISSIONS`, `STAFF_ACTION_LEVELS`, `canRole`):

| Role | Demo Credentials | `staffLevel` | Permitted Views & Actions |
|---|---|---|---|
| **Observer** | `observer` / `observer` *(defined in `DEMO_USERS`, but unreachable in login UI — see §13)* | `0` | Read-only board (`viewBoard`), Queue, Alerts, Analytics, Radar, Observer alerts list. Cannot open `Emergency watch`, `Why`, or any Operations tools. |
| **Pilot** | `pilot.<FLIGHT>` / `pilot` (e.g., `pilot.6E442`) | `0` | Sees **only** `#pilot-summary` (`viewOwnFlight`) for assigned flight; can declare `MAYDAY` or `MEDICAL` for own flight (`declareEmergencyForOwnFlight`). General `#board-dashboard` is hidden. |
| **ATCO** | `atco` / `atco` | `1` | Full board + `Emergency watch` + `Operations tools`: `addFlight`, `clearFlight`, `goAround`, `declareEmergency`, `acknowledgeAlert`, `prioritizeMayday` (`TAKE_NEXT`), `reorderQueue`, `Why this slot?`. **No** clock controls, override, divert, cancel, runway closures/direction, audit, or export. |
| **Admin** | `admin` / `admin` | `3` | Everything ATCO can do, plus: `advanceSimulation` (Play/Pause/Step/Speed/Reset/Random traffic/Auto traffic), `override` (Up/Down), `divert`, `cancel`, `plannedClose`, `emergencyClose`, `reopen`, `setRunwayDirection`, `audit`, `export`. |

---

## 7. Important Files and Functions Reference

| File | Key Symbols | Responsibility |
|---|---|---|
| `engine/config.js` | `RunwayIQ.CONFIG` | All constants: `DURATIONS_MIN`, `WAKE_GAP_MIN`, `FUEL_RESERVE_MIN`, `HOLDING_KG_PER_MIN`, `PRIORITY_WEIGHTS`, `PRIORITY_TIERS`, `OVERWAIT_TAKEOFF_MIN` (20) |
| `engine/fuel.js` | `getFuelAtSimTime`, `getFuelStatus`, `canDivert`, `isUsableAtStart` | Fuel burn (`initialFuelMin - elapsedMin`), reserve checks, diversion reachability |
| `engine/priority.js` | `getPriorityTier`, `getOrdinaryScoreBreakdown`, `compareCandidates` | Tier assignment (`MAYDAY`=500, `MEDICAL`=400, `MAYDAY_FUEL`=300, `OVERWAIT_TAKEOFF`=200, `NORMAL`=100), scoring, reserve-loss protection |
| `engine/scheduler.js` | `scheduleFlights`, `selectNextFlight`, `advancePastClosures`, `isBlockedByOverride` | Main greedy slot-booking loop, closure avoidance, override enforcement, `FCFS`/`LANDINGS_FIRST`/`RUNWAYIQ` comparators |
| `engine/board-state.js` | `createBoardState`, `getBoardAlerts` | Projects `scheduleResult` + `closures` at `now` into `arrivals`, `departures`, KPIs, `activeSlot`, `nextSlot`, and board alerts |
| `js/operations.js` | `initializeOperations`, `replanOperations`, `addOperationFlight`, `moveOperationOverride`, `addPlannedClosure`, `emergencyCloseRunway`, `reopenRunway`, `toggleRunwayDirection`, `refreshOperationAlerts` | Mutates `OP_STATE`, locks started slots, replans pending flights, manages closures/overrides/alerts |
| `js/views.js` | `showView`, `renderViews`, `renderQueueView`, `renderAlertsView`, `renderAnalyticsView`, `renderEmergencyView`, `renderRadarView` | View routing and DOM rendering for all 5 secondary views + runway strip |
| `js/simulator.js` | `trackSimulationEvents`, `renderQueueSimulation`, `runAutoTraffic`, `initializeSimulator` | Tracks landings/departures/joins, renders `#qsim-log` and queue move badges, runs auto-traffic |
| `js/app.js` | `initializeBoard`, `advanceSimulationClock`, `playSimulationTick`, `renderRoleInterface`, `renderBoardState`, `bindLoginForm` | Bootstraps app, manages `PLAY_TIMER` (`setInterval` 1000ms), renders Flow Board & Pilot summary |

---

## 8. Scheduling Algorithm Explanation

Implemented in `engine/scheduler.js` (`scheduleFlights`) and `engine/priority.js`:

1. **Immutable Active/Locked Slots:** `existingSlots` (e.g., `LH760` from `13:52:48` to `14:00:48`, or any slot with `startSec <= simTimeSec`) are copied as-is into `schedule` without modification.
2. **Initial Eligibility & Diversion Pass:** For each pending flight, `evaluateFlightAtTime` checks fuel at `simTimeSec`.
   - If `fuelStatus === "MAYDAY FUEL"`, a `MAYDAY_FUEL` alert is emitted.
   - If `requireDiversionApproval !== true` (note: `operations.js` sets `requireDiversionApproval: true`, while `comparator.js` leaves it `false`!), a landing below reserve whose alternate is reachable (`canDivert`) is automatically diverted.
3. **Greedy Slot-by-Slot Loop (`while (remaining.length > 0)`):**
   - Determines `lastSlot` and `runwayOpen = ceilToMinute(max(lastSlot.endSec, simTimeSec))`.
   - For each remaining flight, computes `actualStart = getEarliestStartWithClosures(...)`:
     - Respects `requestTimeSec`, `readyAfterSec` (set by Go-Around), `lastSlot.endSec + wakeGapSec`, rounded up to whole minutes (`ceilToMinute`), and skips past any `closures` or `existingSlots` (`advancePastClosures`).
   - Filters `readyCandidates` (flights ready at or before `runwayOpen`) and `feasibleLandings` (landings projected `>= reserve` at `actualStart`).
   - If `strategy === "RUNWAYIQ"` and `overrides` exist, filters out flights blocked by an `{ earlierId, laterId }` constraint (`isBlockedByOverride`, though `MAYDAY`/`MEDICAL` are never blocked).
4. **Candidate Selection (`selectNextFlight`):**
   - **Priority Tiers (`getPriorityTier`):** `MAYDAY` (500) > `MEDICAL` (400) > `MAYDAY_FUEL` (300) > `OVERWAIT_TAKEOFF` (200, takeoff waiting > 20 min) > `NORMAL` (100).
   - **Reserve-Loss Protection (`compareCandidates`):** If `tierRank <= 200` (`OVERWAIT_TAKEOFF` or `NORMAL`), a candidate that causes fewer `feasibleLandings` to fall below reserve in the subsequent slot (`countReserveLosses`) strictly wins.
   - **Within-Tier Scoring (`getOrdinaryScoreBreakdown`):**
     $$\text{totalScore} = (100 \times \text{fuelUrgency}) + (200 \times \text{waitMin}) + \text{landingBonus}(50) + (0.01 \times \text{holdingRate}) - (200 \times \text{slotSize}) - (200 \times \text{wakeDelayMin})$$
     where `fuelUrgency = max(0, 30 - (fuelAtStart - reserve))` for landings, and `wakeDelayMin` includes both incoming wake gap and `getFollowingWakeDelay` (for `RUNWAYIQ`).
   - **Tie-breakers:** Earlier `requestTimeSec`, then lexicographical `id`.
5. **Booking & Next-Choice Recording:** Selected flight is pushed to `schedule` with `details.priorityBreakdown` and `previousEntry.details.nextChoice` (used by *Why this slot?*).

---

## 9. Data Model and Data-Flow Explanation

### Flight Object
```js
{
  id: "AI203",
  operation: "LAND" | "TAKEOFF",
  wake: "LIGHT" | "MEDIUM" | "HEAVY" | "SUPER",
  requestTimeSec: 50400, // seconds from midnight
  initialFuelMin: 60,    // LAND only (optional/unused for TAKEOFF)
  alternateMin: 15,      // LAND only
  emergencyType: "NONE" | "MAYDAY" | "MEDICAL",
  passengers: 180,       // optional
  readyAfterSec: 51000   // optional, set by goAroundOperationFlight
}
```

### Data Flow
`BASELINE` / `addOperationFlight` / `addRandomTraffic` → `OP_STATE.flights` → `replanOperations(simTimeSec)` (locks `startSec <= simTimeSec`, schedules pending flights via `scheduleFlights`) → `applyOperationSchedule` (updates `OP_STATE.scheduleResult`, syncs `BOARD_FLIGHTS` / `BOARD_SCHEDULE`, calls `refreshOperationAlerts`) → `renderCurrentBoard()` → `createBoardState(...)` → `renderBoardState()` (updates Flow Board DOM) → `renderOperationsPanels()` & `renderViews()` (updates active secondary view + `trackSimulationEvents()`).

- **Source of Truth:** `RunwayIQ.OP_STATE` (with global aliases `RunwayIQ.BOARD_FLIGHTS` and `RunwayIQ.BOARD_SCHEDULE`) and `RunwayIQ.BOARD_SIM_TIME`.
- **Shared State:** All 6 views and the Pilot summary read from the same `OP_STATE` / `BOARD_SIM_TIME` snapshot.
- **Completed Aircraft:** Flights whose slots have `startSec <= simTimeSec` are moved into `lockedSlots` in `getOperationQueue` and excluded from `arrivals`/`departures` in `createBoardState`, but remain in `OP_STATE.flights` and `OP_STATE.usedFlightIds`.

---

## 10. Simulation Architecture

- **Clock Advancement:** `advanceSimulationClock(seconds)` (`js/app.js:589`) calls `replanOperations(startSec + seconds)` and updates `RunwayIQ.BOARD_SIM_TIME`.
- **Play/Pause:** `startSimulation` (`js/app.js:660`) starts a 1000ms `setInterval` (`PLAY_TIMER`) calling `playSimulationTick()`, advancing by `OP_STATE.speed` (`1`, `5`, or `20` sim seconds per real second).
- **Queue Movement Tracking (`js/simulator.js`):** `trackSimulationEvents(state)` diffs the previous and current `SIM_TRACK` snapshots to increment `SIM_COUNTS` (`landed`, `departed`, `joined`), append to `SIM_EVENTS` (capped at 50), and compute temporary `▲` / `▼` / `New` badges (`SIM_MOVES`, 2500ms TTL).
- **Auto Traffic:** `runAutoTraffic()` adds 1 random flight via `addRandomTraffic(1, randomSeed())` every `180` sim seconds (`SIM_AUTO_EVERY_SEC`) while `SIM_AUTO` is enabled.
- **Reset:** `#qsim-reset` stops the simulation and calls `loadOperationScenario("baseline")`, resetting `OP_STATE`, `BOARD_SIM_TIME` (`14:00:00`), and `SIM_EVENTS`/`SIM_COUNTS`.

---

## 11. State Management and Persistence Explanation

- **Persistence:** **None.** Reloading the page destroys `OP_STATE`, `CURRENT_DEMO_SESSION`, `DEMO_AUDIT_LOG`, `SIM_EVENTS`, and `PLAY_TIMER`, returning to the sign-in screen at `14:00:00` SIM with baseline flights.
- **Global Mutable State:**
  - `RunwayIQ.OP_STATE` (`js/operations.js`)
  - `RunwayIQ.BOARD_SIM_TIME`, `RunwayIQ.BOARD_RUNWAY_DIRECTION`, `RunwayIQ.BOARD_FLIGHTS`, `RunwayIQ.BOARD_SCHEDULE`, `RunwayIQ.PLAY_TIMER`, `RunwayIQ.PLAY_USER`, `RunwayIQ.LOGIN_ROLE` (`js/app.js`)
  - `RunwayIQ.CURRENT_DEMO_SESSION` (`js/auth/session.js`)
  - `RunwayIQ.DEMO_AUDIT_LOG` (`js/data/store.js`)
  - `RunwayIQ.ACTIVE_VIEW`, `RunwayIQ.LAST_BOARD_STATE`, `RunwayIQ.RADAR_SELECTED`, `RunwayIQ.QUEUE_SELECTED` (`js/views.js`)
  - `RunwayIQ.SIM_EVENTS`, `RunwayIQ.SIM_COUNTS`, `RunwayIQ.SIM_TRACK`, `RunwayIQ.SIM_MOVES`, `RunwayIQ.SIM_AUTO` (`js/simulator.js`)

---

## 12. API and External Dependency Inventory

- **External APIs:** None. Zero `fetch`, `XMLHttpRequest`, or WebSocket calls.
- **Third-Party Libraries:** None. Zero npm packages, CDN scripts, or external fonts/icons.
- **Node.js (Dev/Test Only):** Used solely to run `tests/*.js` by piping concatenated scripts into `node` via stdin.

---

## 13. Confirmed Bugs and Potential Issues

### Confirmed Issues (Code-Verified)
1. **Observer Account Unreachable via UI (`js/app.js:543-556` vs `js/auth/roles.js:8`):** `DEMO_USERS` defines `observer`/`observer` and `README.md` documents it, but `bindLoginForm` requires `LOGIN_ROLE` to be `"Pilot"`, `"ATCO"`, or `"Admin"` and rejects any login whose `user.role !== LOGIN_ROLE`.
2. **Dead / Unreachable Scenario & Strategy UI Code:**
   - `css/insights.css:1-68` styles `#strategy-panel`, `#strategy-verdict`, `#strategy-fuel-note`, and `.strategy-scroll-note`, none of which exist in `index.html`.
   - `js/operations.js:1023-1119` defines `STRATEGY_METRICS`, `strategyMetricValue`, `allRowsMatch`, `anyRowMatches`, and `getStrategyVerdict` — never called anywhere.
   - `js/operations.js:1333-1388` defines `loadOperationScenario("fuel")` (BA118), `loadOperationScenario("rush")`, and `loadRandomTraffic()` — only `"baseline"` is ever called from the UI (`#qsim-reset`).
3. **Simulation Mutates Live Operational State:** There is no isolated "what-if" sandbox. Running Play, Auto Traffic, or Reset in `Queue` directly mutates `OP_STATE` and `BOARD_SIM_TIME` for the entire app.
4. **Cross-Role Play Timer Attribution (`js/app.js:618-652`):** Intentionally, `PLAY_TIMER` continues running if Admin logs out and another user (e.g., Pilot) signs in. `playSimulationTick` continues recording `SIM step` and `auto traffic` audit entries under `PLAY_USER` (the previous Admin).
5. **Duplicate Clock Formatter:** `RunwayIQ.formatSlotClock` (`engine/board-state.js:52`) and `RunwayIQ.formatBoardClock` (`js/app.js:51`) are identical.
6. **Inconsistent Queue Reset Tracking (`js/simulator.js:101-104`):** On initial load or backward time jump (`previous === null || now < previous.simTimeSec`), `trackSimulationEvents` calls `trackQueueMoves([], arrivals, true)` for arrivals only, omitting departures.

### Potential Risks
- **Unbounded `OP_STATE.flights` / `usedFlightIds` Growth:** Completed flights are never pruned from `OP_STATE.flights`; long-running auto-traffic sessions will linearly slow down `getOperationQueue` and `findFlightById` lookups.
- **No Error Boundary in `playSimulationTick` for `renderCurrentBoard`:** `advanceSimulationClock` catches scheduler errors, but exceptions in `renderCurrentBoard` or `runAutoTraffic` would leave `PLAY_TIMER` running in an errored state.

---

## 14. Security and Deployment Observations

- **Authentication & Authorization:** Client-side only. Plaintext passwords (`"atco"`, `"admin"`, `"pilot"`, `"observer"`) are hardcoded in `js/auth/roles.js`. `canRole` only gates UI visibility and event handlers; any user can call `RunwayIQ.startDemoSession("admin")` or mutate `RunwayIQ.OP_STATE` in browser DevTools. (Explicitly documented as a demo boundary in `roles.js` and `login.html`.)
- **Deployment:** Zero-config static deployment. No `vercel.json`, no environment variables, no build step. Works identically from `file://` or any static host.

---

## 15. Responsive Design Observations

- CSS breakpoints exist at `1000px`, `900px`, `700px`, and `520px` across `styles.css`, `features.css`, `insights.css`, and `views.css`.
- `.view-shell` switches from single-column to `180px minmax(0, 1fr)` sidebar+content at `min-width: 1000px`.
- `.queue-board` collapses from 2 columns (`max-width: 1000px`) to 1 column (`max-width: 700px`).
- `.ops-tabs` switches to 3-column grid at `max-width: 700px`.
- `@media (prefers-reduced-motion: reduce)` is respected in `styles.css` and `views.css`.
- *Live mobile/tablet rendering on `https://06jugaadexe.vercel.app/` is **Unverified**.*

---

## 16. Features That Work Correctly (Verified via Node Tests)

All 5 Node.js test suites passed on the local codebase:
- `tests/stage1.test.js` (**12/12 passed**): Baseline schedule, no slot overlap, wake gaps & whole-minute ceiling, fuel thresholds, diversion equality/insufficiency, `MAYDAY FUEL` preemption, over-wait takeoff prioritization, seeded traffic determinism, reserve lookahead protection, wake/duration scoring, go-around readiness.
- `tests/edge-cases.js` (**Passed**): Active slot preservation, input immutability, availability boundaries.
- `tests/board-state.test.js` (**8/8 passed**): Second-level slot boundaries, worse-of-now/slot fuel badges, `BA118` `MAYDAY FUEL`, strategy fuel-risk & reserve metrics, overdue takeoff yielding, planned closures & reopen, override preservation.
- `tests/audit.test.js` (**Passed**): Consecutive `SIM step` collapsing, user/scenario range splitting, defensive audit array copying.
- `tests/stage6.test.js` (**6/6 passed**): Fixed demo accounts, dynamic `pilot.<ID>` logins, repeatable `generateNamedTraffic`, unchanged rush-hour generator, `LOGIN_ROLES` credentials, `makeRandomFlightInput` uniqueness.

---

## 17. Features That Are Partially Implemented or Unverified

- **Partially Implemented:**
  - Strategy comparison table & verdict (`getStrategyVerdict`, `#strategy-panel` CSS) — engine & helper logic exist, but the UI table was removed/replaced by `#chart-strategy` in `view-analytics`.
  - Scenarios (`fuel`, `rush`, `loadRandomTraffic`) — functions exist in `js/operations.js`, but no UI controls trigger them (only `baseline` reset).
  - `observer` login — exists in `roles.js`, blocked by `bindLoginForm` in `app.js`.
- **Unverified:**
  - All live UI rendering, DOM interactions, CSS layout, and browser console health on `https://06jugaadexe.vercel.app/` (blocked by Chrome DevTools `DevToolsActivePort` ENOENT).

---

## 18. Technical Debt and Areas That Require Caution

1. **Global Namespace Coupling:** Every file mutates `window.RunwayIQ`. Script load order in `index.html` is critical.
2. **`js/operations.js` Size (1,724 lines):** Combines state management, business validation, alert lifecycle, report export, and all DOM event wiring in one file.
3. **Course-Constraint Legacy (`docs/course-audit.md`):** Code intentionally avoids ES6+ (`let`/`const`, arrow functions, modules, `Array.from`, `.closest()`, `.dataset`) and certain CSS features (`clamp()`, `:focus-visible`). Before modernizing syntax, confirm whether course-scope constraints still apply for the hackathon jury.
4. **Scheduler `requireDiversionApproval` Flag:** `operations.js` passes `requireDiversionApproval: true` (preventing automatic diversions), whereas `comparator.js` omits it (allowing automatic diversions in strategy comparisons). Changing this default alters both live behavior and `tests/board-state.test.js`.

---

## 19. Recommended Order for Implementing Future Changes

1. **Verify Live Deployment:** Run `tests/ui-checklist.md` against `https://06jugaadexe.vercel.app/` and confirm whether the deployed app matches this local repo or a different branch.
2. **Fix Quick Wins / Dead Code:** Decide whether to expose `observer` login and `fuel`/`rush` scenarios in the UI or remove dead code (`#strategy-panel` CSS, `getStrategyVerdict`, `loadRandomTraffic`).
3. **Separate Simulation Sandbox (if requested by jury):** Clone `OP_STATE` for what-if simulations if jury feedback requires non-destructive scenario testing.
4. **UI/UX & Jury Feature Additions:** Implement new dashboard views, charts, or scheduling weights while keeping `engine/` pure and running the 5 Node test suites after every engine edit.
