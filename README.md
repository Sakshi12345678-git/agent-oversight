# AGENT-OVERSIGHT

A full-stack monitoring, interception, and human-in-the-loop oversight platform for autonomous and tool-using AI agents. It pairs a Python backend with a React operator dashboard to observe agent actions in real time, enforce policies, inspect intent and audit trails, and evaluate oversight workload.

## Key Features

- **Real-Time Activity & Risk Monitoring:** Stream and review live agent actions alongside risk alerts in `LiveMonitor.jsx` and `RiskAlertBanner.jsx`.
- **Action Interception & Intent Abstraction:** Intercept agent steps (`interceptor.py`), abstract higher-level intent (`abstractor.py`, `IntentNodeViewer.jsx`), and trace Gemini calls (`gemini_tracer.py`) or Claude hook events (`claude_hook_bridge.py`).
- **Policy Controls & Audit Trails:** Configure oversight rules (`PolicySettings.jsx`), inspect historical execution records (`AuditLogsTable.jsx`), and manage access (`auth.py`, `LoginPage.jsx`).
- **Simulation & Evaluation Tooling:** Test agent behavior locally via `simulate_agent.py`, run structured studies with `eval_study.py`, and analyze operator workload/metrics through `NasaTlxSuite.jsx` and `ResearchAnalytics.jsx`.
