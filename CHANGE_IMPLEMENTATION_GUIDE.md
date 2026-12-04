# SmartRunway / RunwayIQ — Change Implementation Guide

This guide explains how to safely modify, test, and deploy the **RunwayIQ** codebase when implementing hackathon jury feedback.

---

## 1. Running the Project Locally

There is **no install step, no `package.json`, and no build step**.

- **Open in Browser:** Open `index.html` directly in a browser (e.g., double-click `index.html`, or serve the folder with any static HTTP server such as `npx serve .` or VS Code Live Server).
- **Important:** Because all state is in memory, refreshing the browser resets the simulation to `14:00:00` SIM and signs you out.

---

## 2. Testing Changes

### Automated Engine & Logic Tests (Node.js)
Run all 5 test suites from the project root.

**Windows PowerShell (verified working):**
```powershell
Get-Content engine\config.js,engine\utils.js,engine\fuel.js,engine\priority.js,engine\scheduler.js,engine\comparator.js,engine\traffic.js,engine\baseline.js,tests\assert.js,tests\stage1.test.js | node
Get-Content engine\config.js,engine\utils.js,engine\fuel.js,engine\priority.js,engine\scheduler.js,tests\edge-cases.js | node
Get-Content engine\config.js,engine\utils.js,engine\fuel.js,engine\priority.js,engine\scheduler.js,engine\comparator.js,engine\baseline.js,engine\board-state.js,tests\assert.js,tests\board-state.test.js | node
Get-Content engine\config.js,engine\utils.js,js\data\store.js,tests\assert.js,tests\audit.test.js | node
Get-Content engine\config.js,engine\utils.js,engine\traffic.js,js\auth\roles.js,tests\assert.js,tests\stage6.test.js | node
```

**POSIX / Bash (from `README.md`):**
```sh
cat engine/{config,utils,fuel,priority,scheduler,comparator,traffic,baseline}.js tests/{assert,stage1.test}.js | node
cat engine/{config,utils,fuel,priority,scheduler}.js tests/edge-cases.js | node
cat engine/{config,utils,fuel,priority,scheduler,comparator,baseline,board-state}.js tests/{assert,board-state.test}.js | node
cat engine/{config,utils}.js js/data/store.js tests/{assert,audit.test}.js | node
cat engine/{config,utils,traffic}.js js/auth/roles.js tests/{assert,stage6.test}.js | node
```

### Manual UI Testing
Follow `tests/ui-checklist.md` in a browser across Pilot, ATCO, and Admin roles, and verify desktop + mobile (`<= 700px`) layouts.

---

## 3. Building and Deploying

- **Build:** None required. Static HTML/CSS/JS files are served as-is.
- **Deploy:** Push to the connected GitHub repository (`origin`) for Vercel static deployment, or deploy the root directory directly with Vercel. No environment variables or `vercel.json` are used.

---

## 4. Where to Make Common Changes

| Jury Feedback / Feature Area | Primary Files to Modify | Notes |
|---|---|---|
| **Priority weights, fuel reserves, wake gaps, slot durations** | `engine/config.js` | Changing `CONFIG` values will likely break assertions in `tests/stage1.test.js` and `tests/board-state.test.js` that test exact baseline numbers — update tests intentionally if rules change. |
| **Scheduling / tie-breaking / diversion rules** | `engine/scheduler.js`, `engine/priority.js`, `engine/fuel.js` | Keep `engine/` free of `document`/`window` references so Node tests continue to run. |
| **Initial flights / demo scenario** | `engine/baseline.js` | `BASELINE_EXPECTED_ORDER` and `stage1.test.js` depend on `BASELINE`. |
| **Add / expose scenarios (`fuel`, `rush`, custom)** | `index.html`, `js/operations.js` (`loadOperationScenario`, `initializeStage4Controls`) | `loadOperationScenario("fuel")` and `("rush")` already exist in `operations.js` and just need UI buttons/handlers. |
| **Role permissions or demo accounts** | `js/auth/roles.js`, `js/app.js` (`bindLoginForm`) | To re-enable `observer` login, update `LOGIN_ROLES` and `bindLoginForm` role-matching in `js/app.js`. |
| **Flow Board / Pilot summary UI** | `index.html`, `js/app.js`, `css/styles.css`, `css/features.css` | `renderBoardState` in `js/app.js` is the main Flow Board render entry point. |
| **Queue, Alerts, Analytics, Emergency watch, Radar** | `index.html`, `js/views.js`, `js/simulator.js`, `css/views.css` | All 5 secondary views are rendered via `renderViews(state)` → `renderActiveView()`. |
| **New flight actions, closures, overrides, report export** | `js/operations.js`, `index.html` | Register new actions in `OPERATION_ACTIONS` and wire permissions in `STAFF_ACTION_LEVELS` (`js/auth/roles.js`). |

---

## 5. Files NOT to Modify Casually

- **`engine/scheduler.js` (`scheduleFlights`) & `engine/priority.js` (`compareCandidates`):** Core deterministic scheduling and reserve-protection logic. Subtle edits can cause infinite loops (guarded at 10,000 passes) or break safety tier precedence.
- **`index.html` `<script>` load order (lines 703–718):** Scripts use classic globals on `RunwayIQ` without ES modules. Reordering scripts will cause `undefined` function errors at startup.
- **`engine/board-state.js` (`createBoardState`):** Shared projection contract consumed by `js/app.js`, `js/views.js`, `js/simulator.js`, and `tests/board-state.test.js`.

---

## 6. Shared State, Dependencies, and Regression Risks

1. **Shared Mutable State (`OP_STATE` & `BOARD_SIM_TIME`):**
   - `js/simulator.js` (Queue Play/Auto-Traffic/Reset) and `js/operations.js` (Flight actions, Closures, Overrides) both mutate `RunwayIQ.OP_STATE` and `RunwayIQ.BOARD_SIM_TIME`.
   - Any mutation **must** go through `RunwayIQ.replanOperations(simTimeSec)` followed by `RunwayIQ.renderCurrentBoard()` (or `RunwayIQ.finishOperation(...)`) so `BOARD_FLIGHTS`, `BOARD_SCHEDULE`, alerts, audit log, and all views stay synchronized.
2. **Comparison vs. Live Scheduling Divergence:**
   - `operations.js` calls `scheduleFlights` with `requireDiversionApproval: true`.
   - `comparator.js` (`compareStrategies`, used by Analytics `chart-strategy` and the session report) calls `scheduleFlights` **without** `requireDiversionApproval: true`, so `FCFS` / `LANDINGS_FIRST` may auto-divert flights in Analytics that remain in the live queue.
3. **Timer Lifecycle (`PLAY_TIMER`):**
   - `PLAY_TIMER` in `js/app.js` runs across role switches and sign-out. If you add modal dialogs or scenario-switching features, explicitly call `RunwayIQ.stopSimulation(session, reason)` before resetting state.
4. **CSS `.is-hidden` Convention:**
   - Visibility across login, views, ops tabs, and role panels relies on toggling `.is-hidden` (`display: none`). Avoid inline `style.display` overrides that conflict with `setBoardSectionVisible`.

---

## 7. Recommended Process for Implementing Jury Feedback

1. **Classify the Change:** Determine whether the feedback is purely UI/view-level (`index.html`, `css/`, `js/views.js`), operational workflow (`js/operations.js`, `js/simulator.js`), or core scheduling policy (`engine/`).
2. **Run Baseline Tests First:** Execute all 5 Node test suites before making edits to confirm a clean starting state.
3. **Make Incremental Edits:**
   - Keep `engine/` pure (no DOM calls).
   - Route all state mutations through `replanOperations` + `finishOperation` so audit logs, alerts, and all 6 views stay in sync.
4. **Re-run Node Tests + Manual Browser Check:**
   - Re-run all 5 Node test suites.
   - Test in the browser across **Pilot**, **ATCO**, and **Admin** roles, checking the browser console for zero errors and verifying mobile width (`<= 700px`).
