import sys
import json
import urllib.request
import urllib.error

FASTAPI_URL = "http://localhost:8000/api/v1/agent/action"

def main():
    try:
        # Read JSON payload from Claude Code stdin
        input_data = sys.stdin.read()
        if not input_data.strip():
            sys.exit(0)
            
        event = json.loads(input_data)
        
        # Fallback parsing to handle different tool name/input keys across Claude Code versions
        tool_name = (
            event.get("tool_name") 
            or event.get("tool") 
            or event.get("type") 
            or "UnknownTool"
        )
        tool_input = (
            event.get("tool_input") 
            or event.get("arguments") 
            or event.get("input") 
            or {}
        )
        session_id = (
            event.get("session_id") 
            or event.get("sessionId") 
            or "claude-session-default"
        )
        
        # Format payload for our unified engine
        payload = {
            "session_id": session_id,
            "agent_name": "ClaudeCode",
            "tool_name": tool_name,
            "raw_arguments": json.dumps(tool_input)
        }
        
        req = urllib.request.Request(
            FASTAPI_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )
        
        with urllib.request.urlopen(req) as response:
            result = json.loads(response.read().decode("utf-8"))
            
            # If our security engine blocks it, exit with code 2 (signals Claude Code to block)
            if result.get("status") == "BLOCKED" or result.get("risk_level") == "CRITICAL":
                print(f"AGENT-OVERSIGHT BLOCKED: {result.get('risk_reason')}", file=sys.stderr)
                sys.exit(2)
                
        sys.exit(0)
    except Exception as e:
        print(f"Bridge Error: {str(e)}", file=sys.stderr)
        sys.exit(0) # Fail open if oversight server is unreachable

if __name__ == "__main__":
    main()