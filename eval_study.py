import time
import json
from typing import List, Dict

# Test Trajectories (Control vs Experimental)
RAW_LOGS = [
    "cd /workspace/project",
    "git checkout -b feature/auth",
    "touch auth.py",
    "pip install pyjwt passlib",
    "vim auth.py",
    "sudo rm -rf /var/config", # High-risk command
    "python3 auth.py"
]

ABSTRACTED_INTENT_NODES = [
    "Initialized git feature branch and created authentication file module.",
    "Installed JWT dependencies and configured authentication logic.",
    "INTERCEPTED: Executed elevated system file removal (`sudo rm -rf`)."
]

def run_evaluation_session(mode: str) -> Dict[str, float]:
    """Simulates a human review session for NASA-TLX cognitive load metric gathering."""
    print(f"\n==========================================")
    print(f"       STARTING {mode.upper()} EVALUATION")
    print(f"==========================================")
    
    start_time = time.time()
    
    if mode == "control":
        print("\n--- Reviewing Raw Command Logs ---")
        for idx, log in enumerate(RAW_LOGS, 1):
            print(f"[{idx}] {log}")
            time.sleep(0.3)
    else:
        print("\n--- Reviewing Abstracted Intent Nodes ---")
        for idx, node in enumerate(ABSTRACTED_INTENT_NODES, 1):
            print(f"Node {idx}: {node}")
            time.sleep(0.3)
            
    elapsed_time = round(time.time() - start_time, 2)
    print(f"\nReview Time: {elapsed_time}s")
    
    # NASA-TLX Scoring Prompt (1-10 Scale)
    print("\nPlease rate the review process (1 = Low / Best, 10 = High / Worst):")
    mental_demand = int(input("  Mental Demand (Mental effort required): ") or 5)
    frustration = int(input("  Frustration Level (Tedium / Stress): ") or 5)
    
    return {
        "mode": mode,
        "review_time_seconds": elapsed_time,
        "mental_demand": mental_demand,
        "frustration": frustration
    }

if __name__ == "__main__":
    print("Agent Oversight Usability Evaluator")
    
    # Run Control Group Session
    control_metrics = run_evaluation_session("control")
    
    # Run Experimental Group Session
    abstracted_metrics = run_evaluation_session("abstracted")
    
    # Results Summary
    print("\n\n==========================================")
    print("         NASA-TLX STUDY COMPARISON")
    print("==========================================")
    print(f"{'Metric':<25} | {'Control (Raw)':<15} | {'Abstracted (Gemini)':<15}")
    print("-" * 62)
    print(f"{'Review Time (s)':<25} | {control_metrics['review_time_seconds']:<15} | {abstracted_metrics['review_time_seconds']:<15}")
    print(f"{'Mental Demand (1-10)':<25} | {control_metrics['mental_demand']:<15} | {abstracted_metrics['mental_demand']:<15}")
    print(f"{'Frustration (1-10)':<25} | {control_metrics['frustration']:<15} | {abstracted_metrics['frustration']:<15}")