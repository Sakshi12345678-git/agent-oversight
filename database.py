import sqlite3
from datetime import datetime

DB_NAME = "oversight.db"

def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # 1. Agent actions audit ledger table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS agent_actions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            agent_name TEXT NOT NULL,
            tool_name TEXT NOT NULL,
            raw_arguments TEXT NOT NULL,
            risk_level TEXT NOT NULL,
            risk_reason TEXT,
            status TEXT DEFAULT 'PENDING',
            abstracted_intent TEXT,
            human_feedback TEXT,
            timestamp TEXT NOT NULL
        )
    """)

    # 2. Security & Abstraction policies table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS policies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            blacklist TEXT,
            batch_size INTEGER
        )
    """)

    # 3. NASA-TLX operator workload evaluation scores table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS nasa_tlx_scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mental INTEGER,
            physical INTEGER,
            temporal INTEGER,
            performance INTEGER,
            effort INTEGER,
            frustration INTEGER,
            aggregate_score INTEGER,
            timestamp TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()

def get_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

if __name__ == "__main__":
    init_db()
    print("Database and all oversight tables initialized successfully.")