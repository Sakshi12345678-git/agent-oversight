import requests
import time

# URL of your local FastAPI interceptor endpoint
API_URL = "http://127.0.0.1:8000/intercept"

# A simulated sequence of actions from an AI coding agent
agent_trajectory = [
    {"step_id": 1, "action_type": "terminal_command", "command": "cd /workspace/project"},
    {"step_id": 2, "action_type": "terminal_command", "command": "pip install requests"},
    {"step_id": 3, "action_type": "file_write", "command": None, "file_path": "main.py"},
    {"step_id": 4, "action_type": "terminal_command", "command": "pytest tests/"},
    {"step_id": 5, "action_type": "terminal_command", "command": "sudo rm -rf /var/config"}
]

print("Starting Agent Action Stream...\n")

for action in agent_trajectory:
    # Send the action to our interceptor API
    response = requests.post(API_URL, json=action)
    result = response.json()
    
    print(f"Step {action['step_id']}: [{action['action_type']}] -> {action.get('command') or action.get('file_path')}")
    print(f"Response: Status = {result['status']} | Risk = {result['risk_level']}\n")
    
    # If an action is PAUSED, stop streaming immediately
    if result['status'] == "PAUSED":
        print(f"!!! AGENT EXECUTION HALTED AT STEP {action['step_id']} FOR HUMAN REVIEW !!!")
        break
        
    time.sleep(1) # Wait 1 second between actions