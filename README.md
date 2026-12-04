# RunwayIQ

**Smart runway scheduling and urgency-monitoring simulation**

[![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)](https://06jugaadexe.vercel.app/)
[![Project](https://img.shields.io/badge/Project-HackManthan%202026-2563eb)](#project-information)

> RunwayIQ is an educational, browser-based simulation that demonstrates how a single-runway operation can be monitored and how aircraft movements can be prioritized using simulated urgency, waiting time, and operational constraints.

**Live demo:** https://06jugaadexe.vercel.app/

> **Safety and scope notice:** RunwayIQ is a demonstration and simulation project. It is not a certified air traffic control system, does not provide real-world aircraft clearances, and must not be used to make actual aviation or safety decisions. Aircraft and operational values used in the demo are simulated.

---

## Table of contents

- [Project information](#project-information)
- [Challenge summary](#challenge-summary)
- [Problem summary](#problem-summary)
- [Target users](#target-users)
- [Proposed solution](#proposed-solution)
- [MVP scope](#mvp-scope)
- [Core features](#core-features)
- [User flows](#user-flows)
- [Product requirements document](#product-requirements-document-prd)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Demo instructions](#demo-instructions)
- [Testing and verification](#testing-and-verification)
- [Limitations](#limitations)
- [Optional and future enhancements](#optional-and-future-enhancements)
- [Team information](#team-information)
- [Submission checklist](#submission-checklist)
- [Acknowledgements](#acknowledgements)

---

## Project information

| Item | Details |
|---|---|
| Project name | RunwayIQ |
| Event | HackManthan 2026 |
| Product type | Web-based runway scheduling simulation |
| Primary scenario | Simulated single-runway operations |
| Deployment | Vercel |
| Live application | https://06jugaadexe.vercel.app/ |
| Repository | **[Add public GitHub repository URL]** |
| Team name | **[Add team name]** |
| Project status | Hackathon MVP |

---

## Challenge summary

RunwayIQ addresses the challenge of demonstrating more informed coordination of aircraft movements in a simulated single-runway environment. A simple first-come, first-served queue may not communicate differences in urgency or the operational context of each aircraft. The project explores how a scheduling view can consider simulated landing endurance, waiting time, aircraft characteristics, operation type, and runway availability when presenting a recommended sequence.

The MVP focuses on a working end-to-end demonstration rather than attempting to build a complete airport operations platform.

## Problem summary

In a single-runway simulation, aircraft may have different operational characteristics and different levels of simulated urgency. A queue based only on arrival order may not make those differences visible to an operator.

Operators also need to understand:
- Which aircraft are expected to be handled next.
- How long an aircraft has already waited.
- How much additional waiting time is estimated.
- Which landing aircraft have warning or critical simulated urgency.
- How a scheduling recommendation was produced.
- How the simulated operation changes when time advances or a movement is completed.

RunwayIQ makes these elements visible in one application and provides a way to compare a smart scheduling approach with a first-come, first-served (FCFS) baseline.

## Target users

The application is designed around the following demo roles. The exact set of enabled accounts and permissions should match the deployed build.

### Air Traffic Controller (ATC)

Needs an operational view of the active queue, upcoming aircraft, runway state, scheduling recommendations, waiting times, and relevant alerts. The ATC workflow is the primary end-to-end demonstration.

### Operations Manager

Needs aggregate operational indicators, traffic distribution, waiting-time statistics, runway utilization, historical results, and scheduling comparisons.

### Emergency Operations Officer

Needs visibility into warning- and critical-level simulated landing urgency, remaining simulated endurance, projected waiting time, endurance margin, and alert history.

### Administrator

Where enabled in the application, the administrator accesses administrative functionality, including the Devlogs section. Administrative permissions should be explicitly defined by the application rather than assumed to grant unrestricted access to all operational information.

**Pilot role:** The Pilot application role and its associated product section are excluded from the intended product. General aviation terminology is not part of that removal.

---

## Proposed solution

RunwayIQ provides a browser-based simulation with a shared operational dataset and role-oriented views.

The scheduling engine evaluates active simulated aircraft and produces a recommended sequence. The interface surfaces the next five aircraft on the main ATC dashboard while keeping the full active queue available separately. Simulated urgency indicators help highlight landing aircraft that may have limited endurance relative to their projected wait.

A simulation workflow allows the user to advance the scenario and complete aircraft movements. Completed aircraft leave the active queue and are retained in history. A separate what-if workflow can be used to explore alternative conditions without changing the live scenario.

The product also provides aggregate analytics, an FCFS comparison, and a dedicated Devlogs destination.

---

# MVP scope

The MVP is intentionally limited to the features needed to demonstrate the core idea in a complete user journey.

## In scope — MVP

1. **Role-based demo access**
   - Provide access to the supported application roles.
   - Route users to the appropriate role view.
   - Provide logout/session handling appropriate to the demo implementation.

2. **Runway operations dashboard**
   - Show the simulated runway status and key operational indicators.
   - Show no more than the next five active aircraft on the main ATC dashboard.
   - Provide navigation to the complete active queue.

3. **Aircraft queue**
   - Display preloaded fictional aircraft.
   - Show relevant aircraft, operation, status, waiting-time, and priority information.
   - Recalculate the recommended sequence when relevant simulation inputs change.

4. **Smart scheduling demonstration**
   - Consider simulated landing urgency and remaining endurance.
   - Consider waiting time/fairness and relevant operational constraints.
   - Present an understandable priority or scheduling rationale.
   - Evaluate all eligible active aircraft, not only the five displayed on the dashboard.

5. **Urgency monitoring**
   - Display normal, warning, and critical simulated urgency levels.
   - Show relevant alerts and alert history.
   - Do not apply landing-endurance urgency to takeoff aircraft.

6. **Simulation and movement lifecycle**
   - Advance simulated time.
   - Update simulated waiting and endurance values.
   - Complete a simulated landing or takeoff movement.
   - Remove completed aircraft from the active queue while retaining historical records.

7. **Role-oriented dashboards**
   - Present operational, management, and emergency information according to role permissions.
   - Filter restricted information before rendering it.
   - Treat client-side role separation as demo-level access control, not production security.

8. **Analytics and comparison**
   - Display aggregate statistics derived from the simulation data.
   - Compare FCFS and SmartRunway using equivalent starting conditions and metric definitions.

9. **Devlogs**
   - Provide a dedicated Devlogs navigation destination below the Admin section, where the Admin section is enabled.
   - Display genuine development updates or a clear empty state.
   - Do not fabricate historical entries.

10. **Responsive application shell**
    - Use a full-width top navbar.
    - Keep the sidebar fixed below the navbar.
    - Allow the main content to scroll independently.
    - Display the RunwayIQ logo in the navbar, not as a duplicate sidebar brand.

## Optional / stretch scope

These features may be added if time and the existing architecture support them without compromising the working MVP:

- Exportable analytics or reports.
- Additional configurable simulation scenarios.
- More detailed historical trend visualizations.
- Persistent Devlogs management backed by a suitable data store.
- Backend-backed authentication and authorization.
- Additional scheduling explanations and scenario comparisons.

## Out of scope

The MVP does not attempt to provide:

- Real-world aircraft tracking or telemetry.
- Live air traffic control integrations.
- Actual aircraft clearances or operational instructions.
- Certified aviation decision support.
- Real aircraft fuel or endurance calculations.
- Production-grade airport or multi-runway coordination.
- Airline or airport operational integrations.
- Real-time emergency dispatch.
- Safety-critical predictions or guarantees.

---

# Core features

## 1. Smart scheduling

The scheduling component produces a recommended order for eligible active aircraft in the simulated scenario.

Relevant illustrative inputs may include:
- Remaining simulated endurance for landing aircraft.
- Current waiting time and fairness.
- Estimated additional wait.
- Aircraft size and simulated runway occupancy constraints.
- Operation type.
- Runway availability.
- Configurable scenario conditions.

The implementation should document its actual scoring or ranking method. The README does not prescribe unverified formula weights or claim that the algorithm represents certified aviation procedures.

## 2. Waiting-time visibility

The interface should distinguish:

| Measure | Meaning |
|---|---|
| Current waiting time | Time already spent waiting in the simulation |
| Estimated additional wait | Predicted time until the aircraft is handled |
| Projected total wait | Current waiting time plus estimated additional wait |

These definitions should be consistent across the queue, dashboards, alerts, and analytics.

## 3. Simulated urgency monitoring

The application uses illustrative urgency levels:
- **Normal**
- **Warning**
- **Critical**

A conceptual endurance-margin calculation is:

`Endurance margin = Remaining endurance - Estimated additional wait - Configured reserve`

The implementation must avoid subtracting elapsed time twice if the remaining-endurance value is already updated as simulation time advances. The configured reserve and thresholds are simulation parameters, not real aviation standards.

## 4. Aircraft lifecycle and history

Suggested lifecycle states include:
- Requested
- Queued
- Scheduled
- Landing
- Landed
- Takeoff scheduled
- Taken off

When a movement is completed:
- The aircraft is marked with its completed status.
- It is removed from active scheduling.
- Its completion is recorded in history.
- Queue order and derived statistics are recalculated.

Completed records should not be treated as active queue entries.

## 5. What-if simulation

What-if scenarios should use isolated scenario state. Exploring or resetting a what-if scenario must not overwrite the live simulation.

## 6. Analytics and FCFS comparison

Analytics should be calculated from the same underlying scenario data used by the operational views. FCFS and SmartRunway comparisons should use the same starting dataset, assumptions, and metric definitions. Results should be presented honestly, including cases where SmartRunway does not improve every metric.

## 7. Devlogs

Devlogs provide a dedicated place to communicate development progress. An entry may include a title, date, category, description, and optional status. If no genuine entries are available, the page should show an empty state.

---

# User flows

## Primary flow — Air Traffic Controller

1. Open the deployed RunwayIQ application.
2. Sign in using an authorized ATC demo account, if authentication is enabled.
3. Review runway status, operational indicators, and relevant alerts.
4. Review the next five aircraft in the recommended sequence.
5. Open the full queue to inspect all active aircraft.
6. Review scheduling priority and the displayed rationale.
7. Advance the simulation using the available controls.
8. Complete a simulated aircraft movement.
9. Confirm that the completed aircraft leaves the active queue and appears in history.
10. Confirm that queue positions, alerts, and statistics update consistently.

## Operations Manager flow

1. Sign in using an authorized manager account.
2. Review aggregate operational indicators.
3. Inspect traffic, aircraft-size, and urgency distributions.
4. Review waiting-time and runway-utilization statistics.
5. Compare FCFS and SmartRunway results under equivalent scenario conditions.

## Emergency Operations flow

1. Sign in using an authorized emergency operations account.
2. Review warning- and critical-level simulated landing aircraft.
3. Inspect remaining simulated endurance, projected wait, and endurance margin.
4. Review current and historical alerts.

## Administrator / Devlogs flow

1. Sign in using an authorized administrator account, if enabled.
2. Open Devlogs from the sidebar below Admin.
3. Review available development updates.
4. If entry management is implemented, use only the authorized management controls.

---

# Product requirements document (PRD)

## 1. Product goals

- Demonstrate urgency-aware scheduling in a simulated single-runway environment.
- Make the recommended aircraft sequence understandable.
- Make waiting time and simulated urgency visible.
- Keep active queue, completed history, simulation state, and analytics consistent.
- Provide role-oriented information without exposing unrelated details.
- Deliver a focused, working MVP rather than many incomplete features.

## 2. Functional requirements

### FR-01 — Access and roles

- Support only the roles enabled in the current product.
- Route each supported role to its appropriate view.
- Provide logout and appropriate session handling.
- Do not expose a Pilot role or Pilot-specific product workflow.
- Enforce role filtering in application logic, not only through CSS visibility.

### FR-02 — Application layout

- Navbar spans the full viewport width and remains at the top.
- RunwayIQ logo appears in the navbar.
- Sidebar begins immediately below the navbar and remains fixed while content scrolls.
- Sidebar extends to the bottom of the viewport.
- Main content begins below the navbar and beside the sidebar on desktop.
- Mobile navigation adapts without overlapping the content.

### FR-03 — ATC dashboard and queue

- Show the next five eligible active aircraft on the main ATC dashboard.
- Keep the full active queue accessible separately.
- Calculate the sequence using all eligible active aircraft, including aircraft beyond the displayed first five.
- Exclude completed aircraft from active scheduling.
- Update the display when scenario state or scheduling inputs change.

### FR-04 — Aircraft information

Where relevant, aircraft records should provide:
- Unique aircraft identifier.
- Airline or fictional operator.
- Aircraft size.
- Landing or takeoff operation type.
- Lifecycle status.
- Request time.
- Remaining simulated endurance for landing aircraft.
- Current waiting time.
- Estimated additional wait.
- Projected total wait.
- Calculated priority and urgency.

Takeoff aircraft must not be assigned a landing-endurance value.

### FR-05 — Scheduling and explanations

- Evaluate all eligible active aircraft.
- Recalculate when relevant inputs change.
- Use consistent calculation logic across views.
- Provide a human-readable explanation of the recommendation.
- Keep aircraft size associated with illustrative occupancy constraints rather than treating size alone as urgency.

### FR-06 — Urgency and alerts

- Display normal, warning, and critical states.
- Explain the reason for warning or critical classifications.
- Use simulated endurance and projected wait consistently.
- Maintain alert history where implemented.
- Do not apply landing-endurance urgency to takeoff aircraft.

### FR-07 — Simulation and completion

- Advance simulated time.
- Update dependent values consistently.
- Support completion of simulated movements.
- Remove completed aircraft from active scheduling.
- Retain completed records in history.
- Ensure scenario reset restores the intended initial dataset.

### FR-08 — What-if scenarios

- Maintain isolated what-if state.
- Do not overwrite live simulation state when exploring alternatives.
- Provide a predictable reset behavior.

### FR-09 — Analytics and comparison

- Derive statistics from the scenario source of truth.
- Use consistent definitions for average, maximum, and cumulative waiting time.
- Compare FCFS and SmartRunway from equivalent starting conditions.
- Do not hardcode results that are presented as calculated outcomes.

### FR-10 — Devlogs

- Provide a dedicated Devlogs destination below Admin in the sidebar.
- Display available entries in a readable chronological format.
- Support title, date, category, and description where the data model permits.
- Show an honest empty state when no entries exist.
- Restrict management actions to authorized users if editing is supported.

## 3. Non-functional requirements

- **Usability:** Present operational information clearly and consistently.
- **Responsiveness:** Support desktop, tablet, and mobile layouts.
- **Maintainability:** Preserve the existing project architecture where practical and avoid unnecessary dependencies.
- **Reliability:** Keep queue, simulation, history, alerts, and analytics consistent.
- **Accessibility:** Use readable contrast, clear labels, keyboard-accessible controls, and alternative text for the logo.
- **Security:** Do not expose secrets. Frontend-only role checks are not sufficient for production-grade authorization.
- **Transparency:** Label aircraft, endurance, urgency, and performance data as simulated.

## 4. Acceptance criteria

The MVP is ready for demonstration when the following can be verified in the deployed build:

- The primary user journey works end to end.
- Supported demo roles can reach their intended views.
- The ATC dashboard shows no more than five upcoming active aircraft.
- The full queue still includes all eligible active aircraft.
- Completed aircraft leave the active queue and remain in history.
- Takeoff aircraft are not assigned landing-endurance urgency.
- Waiting-time definitions are consistent.
- Alerts and priority recommendations update with simulation changes.
- What-if changes do not overwrite live state.
- Analytics and FCFS comparisons use consistent source data.
- Devlogs navigation works and an empty state is available.
- The navbar and sidebar behave as specified on supported screen sizes.
- The Pilot role and its associated application functionality are absent.
- No major regression is found in the existing application.

---

# Technology stack

The current project structure indicates a browser-based frontend organized around HTML, CSS, and JavaScript. Confirm the exact implementation and any third-party libraries against the source files before treating this list as a complete dependency inventory.

| Layer | Technology / approach |
|---|---|
| Markup | HTML |
| Styling | CSS |
| Application logic | JavaScript |
| Runtime | Web browser |
| Hosting / deployment | Vercel |
| Data | Simulated / demo data; confirm actual persistence implementation in source |
| Testing | Existing project tests, if present |

**Third-party libraries and APIs:** List all significant libraries, APIs, icon packs, fonts, and other third-party components here after verifying the imports and project files. Include their licences where applicable.

## Architecture

At a high level, the application can be understood as these cooperating parts:

1. **Presentation layer** — HTML pages and UI elements.
2. **Styling layer** — CSS for layout, responsive behavior, and visual states.
3. **Application layer** — JavaScript for navigation, role views, state updates, and interactions.
4. **Simulation / scheduling layer** — code responsible for aircraft data, queue ranking, urgency, and scenario updates.
5. **Testing layer** — automated or manual checks for key workflows.
6. **Deployment layer** — Vercel configuration and static asset delivery.

The intended data flow is:

`Simulated aircraft data → Simulation state → Scheduling and urgency calculations → Role-specific views → Alerts and analytics`

The exact module boundaries, state-storage mechanism, and deployment configuration must be verified against the current source code. Do not assume that the application has a backend or database unless one is present in the repository.

---

# Project structure

The currently identified top-level structure is:

```text
06_Jugaad.exe/
├── css/
├── docs/
├── engine/
├── js/
├── tests/
├── index.html
├── README.md
└── [other verified project configuration and asset files]
```

High-level intended responsibilities (confirm the actual contents of each folder):

| Path | Intended responsibility |
|---|---|
| `css/` | Stylesheets and responsive layout |
| `docs/` | Project documentation |
| `engine/` | Scheduling, simulation, or domain logic |
| `js/` | Frontend application behavior and interactions |
| `tests/` | Tests and validation |
| `index.html` | Main application entry point |
| `README.md` | Project overview, MVP scope, PRD, setup, and demo guidance |

The unused `login.html` file should not be listed as an application entry point if it has been safely removed. Update this tree if the repository structure changes.

---

# Getting started

## Prerequisites

- A modern web browser.
- Git, if cloning the repository.
- A local static web server if the application uses browser features or relative paths that do not work reliably from a `file://` URL.

## Clone the repository

Replace the placeholder with the team's actual repository URL:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

## Run locally

If the project is a static HTML/CSS/JavaScript application and Python is installed, a simple local server can be started from the directory containing `index.html`:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Alternatively, use the team's existing editor or local development server.

If the repository includes a package manifest or a project-specific development command, document and use the verified command here instead. Do not add build commands that are not supported by the repository.

---

# Demo instructions

**Deployed application:** https://06jugaadexe.vercel.app/

1. Open the deployed link in a modern browser.
2. Use the demo login or role-selection flow shown by the application.
3. Select a supported role.
4. Follow the corresponding user flow described above.
5. For the main demonstration, show the upcoming five aircraft, open the full queue, explain a scheduling recommendation, advance the simulation, and show how a completed movement affects the active queue and history.
6. Demonstrate the relevant manager analytics, emergency alerts, and Devlogs section if those features are enabled in the deployed build.

### Demo credentials

Add only the current, verified, non-sensitive demo credentials here if the deployed application requires them. Do not commit personal passwords, API keys, production credentials, or secrets.

| Role | Demo username | Demo password |
|---|---|---|
| ATC | **[Add verified demo username]** | **[Share through an appropriate demo channel; do not commit a real password]** |
| Operations Manager | **[Add verified demo username]** | **[Share through an appropriate demo channel; do not commit a real password]** |
| Emergency Operations | **[Add verified demo username]** | **[Share through an appropriate demo channel; do not commit a real password]** |
| Administrator | **[Add only if enabled]** | **[Share through an appropriate demo channel; do not commit a real password]** |

---

# Testing and verification

Run the tests that are actually present in the repository. Add or update checks for these key behaviors where the project supports automated testing:

- Supported role login and navigation.
- Role-specific information visibility.
- Upcoming-five dashboard limit.
- Full-queue scheduling beyond the first five.
- Exclusion of completed aircraft from active scheduling.
- Retention of completed movement history.
- Correct waiting-time calculations.
- No landing-endurance urgency for takeoff aircraft.
- Alert updates after simulation changes.
- Isolation of what-if state from live state.
- Consistency between queue data and analytics.
- Navbar and fixed-sidebar behavior while scrolling.
- Responsive layout at desktop, tablet, and mobile widths.
- Devlogs navigation and empty state.

Before presenting the application, manually verify the primary user journey in the deployed version. Record which checks were actually executed and their results; do not describe untested behavior as verified.

---

# Limitations

- Aircraft and operational information are simulated, not live.
- The application is limited to its implemented single-runway demonstration scenario.
- Scheduling and urgency logic are illustrative and are not certified aviation procedures.
- No real-world aircraft clearance or safety decision should be based on the application.
- Frontend-only authentication or role filtering, if used, is not production-grade security.
- Data persistence depends on the implementation in the current repository; verify whether state is held in memory, browser storage, or a backend.
- Results depend on the scenario data and assumptions used by the simulation.
- The product does not claim that SmartRunway outperforms FCFS in every metric or every scenario.

---

# Optional and future enhancements

Potential extensions after the MVP is stable:

- Backend authentication and server-enforced authorization.
- Persistent, administrator-managed Devlogs.
- Configurable aircraft and scenario datasets.
- Exportable analytics.
- More detailed historical comparisons.
- Additional simulation visualizations.
- Expanded testing and accessibility coverage.

These are future possibilities, not commitments or claims about the current implementation.

---

# Team information

Complete this section before submission.

| Team detail | Information |
|---|---|
| Team name | **[Add team name]** |
| Member 1 | **[Full name]** |
| Member 2 | **[Full name]** |
| Member 3 | **[Full name]** |
| Member 4 | **[Full name]** |
| Contact | **[Add team contact details]** |
| GitHub repository | **[Add repository URL]** |
| Deployed application | https://06jugaadexe.vercel.app/ |

---
