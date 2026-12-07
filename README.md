# AGENT-OVERSIGHT

A full-stack monitoring, interception, and human-in-the-loop oversight platform for autonomous and tool-using AI agents. It pairs a Python backend with a React operator dashboard to observe agent actions in real time, enforce policies, inspect intent and audit trails, and evaluate oversight workload.

## Key Features

- **Real-Time Activity & Risk Monitoring:** Stream and review live agent actions alongside risk alerts in `LiveMonitor.jsx` and `RiskAlertBanner.jsx`.
- **Action Interception & Intent Abstraction:** Intercept agent steps (`interceptor.py`), abstract higher-level intent (`abstractor.py`, `IntentNodeViewer.jsx`), and trace Gemini calls (`gemini_tracer.py`) or Claude hook events (`claude_hook_bridge.py`).
- **Policy Controls & Audit Trails:** Configure oversight rules (`PolicySettings.jsx`), inspect historical execution records (`AuditLogsTable.jsx`), and manage access (`auth.py`, `LoginPage.jsx`).
- **Simulation & Evaluation Tooling:** Test agent behavior locally via `simulate_agent.py`, run structured studies with `eval_study.py`, and analyze operator workload/metrics through `NasaTlxSuite.jsx` and `ResearchAnalytics.jsx`.

## Architecture Highlights

- **Backend & Oversight Core (Python):**
  - `main.py` — Application entry point and API/orchestration layer.
  - `interceptor.py` & `claude_hook_bridge.py` — Capture and gate agent actions or external hook events before/during execution.
  - `abstractor.py` & `gemini_tracer.py` — Distill raw execution steps into readable intent representations and Gemini traces.
  - `auth.py` & `database.py` — Authentication helpers and persistent storage (local SQLite `oversight.db` at runtime).
  - `simulate_agent.py` & `eval_study.py` — Synthetic agent runs and evaluation workflows.
- **Operator Dashboard (React + Vite):**
  - Modular UI components under `dashboard/src/components/` (`LiveMonitor.jsx`, `IntentNodeViewer.jsx`, `AuditLogsTable.jsx`, `PolicySettings.jsx`, `RiskAlertBanner.jsx`, `NasaTlxSuite.jsx`, `ResearchAnalytics.jsx`, `LoginPage.jsx`).

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/operators/register` | Register a new human operator |
| `POST` | `/api/v1/operators/login` | Authenticate an operator |
| `GET` | `/api/v1/operators` | List registered operators |
| `POST` | `/api/v1/agent/action` | Ingest an intercepted or traced agent action |
| `GET` | `/api/v1/actions` | Retrieve queued and reviewed agent actions |
| `PATCH` | `/api/v1/action/{action_id}/decision` | Record an operator approval or rejection |
| `GET` / `POST` | `/api/v1/policies` | Fetch or update active oversight policies |
| `POST` | `/api/v1/tlx` | Submit NASA-TLX cognitive workload ratings |
| `GET` | `/api/v1/analytics` | Retrieve oversight and study evaluation metrics |
