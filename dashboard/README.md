# Autonomous AI Agent Oversight Middleware

An open-source middleware platform for autonomous AI coding agents featuring execution interception, adaptive trace abstraction via Gemini 3.6 Flash, risk evaluation, and human oversight controls.

## Features
- **Execution Interceptor:** Inspects action trajectories and halts high-risk commands (e.g., `sudo`, `rm -rf`).
- **Trace Abstraction Engine:** Distills multi-step raw terminal execution logs into high-level intent nodes.
- **Oversight Dashboard:** React/Vite UI with live streaming execution feeds and human-in-the-loop override controls.
- **NASA-TLX Study Harness:** Automated script evaluating cognitive load reduction during agent supervision.

## Architecture & Setup
1. **Backend Server (`interceptor.py`):**
   ```bash
   pip install fastapi uvicorn pydantic google-genai
   uvicorn interceptor:app --reload