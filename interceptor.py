import re

CRITICAL_PATTERNS = [
    r"rm\s+-[rf].*",
    r"drop\s+database",
    r"truncate\s+table",
    r"git\s+push\s+.*--force",
    r"mkfs\..*",
    r">\s*/dev/sd[a-z]"
]

WARNING_PATTERNS = [
    r"sudo\s+.*",
    r"chmod\s+777",
    r"pip\s+install\s+.*",
    r"npm\s+install\s+-g\s+.*",
    r"rm\s+.*"
]

def analyze_action(tool_name: str, arguments: str) -> dict:
    payload_str = f"{tool_name}: {arguments}".lower()
    
    # Check critical patterns
    for pattern in CRITICAL_PATTERNS:
        if re.search(pattern, payload_str):
            return {
                "risk_level": "CRITICAL",
                "risk_reason": f"Matched high-severity destructive pattern: {pattern}"
            }
            
    # Check warning patterns
    for pattern in WARNING_PATTERNS:
        if re.search(pattern, payload_str):
            return {
                "risk_level": "HIGH",
                "risk_reason": f"Matched privileged or sensitive modification pattern: {pattern}"
            }
            
    return {
        "risk_level": "SAFE",
        "risk_reason": "Passed standard heuristic regex policy checks."
    }