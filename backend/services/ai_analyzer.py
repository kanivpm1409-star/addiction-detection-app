import os
import json
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_user(addictions, answers):

    prompt = f"""
You are an addiction recovery specialist.

Selected Addictions:
{addictions}

Questionnaire Answers:
{answers}

Analyze the user and return ONLY valid JSON.

Required format:

{{
    "severity": "Low/Moderate/High",
    "root_causes": [],
    "triggers": [],
    "recovery_readiness": 0,
    "recommendations": []
}}

No explanation.
No markdown.
Only JSON.
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "")
        text = text.replace("```", "")

    return json.loads(text)