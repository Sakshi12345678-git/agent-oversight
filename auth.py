from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
from datetime import datetime

app = FastAPI(title="Agent Oversight Backend", version="1.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize SQLite Database & Tables
# Initialize SQLite Database & Tables
def init_db():
    conn = sqlite3.connect("oversight.db")
    cursor = conn.cursor()
    
    # Policies Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS policies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            blacklist TEXT,
            batch_size INT
        )
    """)
    
    cursor.execute("SELECT COUNT(*) FROM policies")
    if cursor.fetchone()[0] == 0:
        cursor.execute("INSERT INTO policies (blacklist, batch_size) VALUES (?, ?)", 
                       ("sudo, rm -rf, drop table, chmod 777", 3))
    
    # Drop old mismatched audit table and recreate with correct columns
    cursor.execute("DROP TABLE IF EXISTS audit_logs")
    cursor.execute("""
        CREATE TABLE audit_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT,
            agent_name TEXT DEFAULT 'Autonomous Coding Agent',
            action TEXT,
            status TEXT,
            timestamp TEXT
        )
    """)
    
    conn.commit()
    conn.close()

init_db()

# Request Models
class PolicyUpdate(BaseModel):
    blacklist: str
    batch_size: int

class DecisionPayload(BaseModel):
    decision: str
    session_id: str = "SESSION-MCA-2026"
    action: str = "sudo rm -rf /var/config"
    agent_name: str = "Autonomous Coding Agent"

# API Endpoints

@app.get("/")
def read_root():
    return {"status": "online", "message": "Agent Oversight FastAPI Gateway is running."}

@app.get("/api/policies")
def get_policies():
    conn = sqlite3.connect("oversight.db")
    cursor = conn.cursor()
    cursor.execute("SELECT blacklist, batch_size FROM policies ORDER BY id DESC LIMIT 1")
    row = cursor.fetchone()
    conn.close()
    if row:
        return {"blacklist": row[0], "batch_size": row[1]}
    return {"blacklist": "sudo, rm -rf, drop table, chmod 777", "batch_size": 3}

@app.post("/api/policies")
def save_policies(policy: PolicyUpdate):
    conn = sqlite3.connect("oversight.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO policies (blacklist, batch_size) VALUES (?, ?)", (policy.blacklist, policy.batch_size))
    conn.commit()
    conn.close()
    return {"status": "success", "message": "Policy rules updated and applied live successfully!"}

@app.post("/api/decision")
def record_decision(payload: DecisionPayload):
    conn = sqlite3.connect("oversight.db")
    cursor = conn.cursor()
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    cursor.execute(
        "INSERT INTO audit_logs (session_id, agent_name, action, status, timestamp) VALUES (?, ?, ?, ?, ?)",
        (payload.session_id, payload.agent_name, payload.action, payload.decision, timestamp)
    )
    conn.commit()
    conn.close()
    return {"status": "success", "decision_registered": payload.decision, "timestamp": timestamp}

@app.get("/api/audit")
@app.get("/api/audit-logs")
def get_audit_logs():
    conn = sqlite3.connect("oversight.db")
    cursor = conn.cursor()
    cursor.execute("SELECT session_id, agent_name, action, status, timestamp FROM audit_logs ORDER BY id DESC")
    rows = cursor.fetchall()
    conn.close()
    
    logs = []
    for r in rows:
        logs.append({
            "session_id": r[0],
            "agent_name": r[1],
            "action": r[2],
            "status": r[3],
            "timestamp": r[4]
        })
    return logs