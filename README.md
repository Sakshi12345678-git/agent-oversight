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
