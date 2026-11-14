from google import genai

# Replace with your actual Gemini API key from Google AI Studio
GEMINI_API_KEY = "AQ.Ab8RN6LnitZG0hGyvLedSHkF4q_iSiwtyksvonlEw6KrSOrLOQ"

# Initialize the modern Gemini client
client = genai.Client(api_key=GEMINI_API_KEY)

def summarize_trace_batch(raw_steps: list) -> str:
    """Takes a list of raw agent execution steps and converts them 
    into a single high-level intent summary."""
    
    prompt = f"""
    You are an AI oversight system. Summarize the following raw execution steps 
    into a single, concise (1-sentence) high-level human-readable intent description.
    
    Raw Execution Steps:
    {raw_steps}
    
    High-Level Intent Summary:
    """
    
    # Using the current standard flash model
    response = client.models.generate_content(
        model='gemini-3.6-flash',
        contents=prompt,
    )
    
    return response.text.strip()

# Test steps
test_steps = [
    "cd /workspace/project",
    "git checkout -b feature/auth",
    "touch auth.py"
]

print("Raw Steps:", test_steps)
print("\nGenerating Abstracted Intent Node...")
print(summarize_trace_batch(test_steps))