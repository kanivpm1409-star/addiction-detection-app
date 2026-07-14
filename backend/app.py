from flask import Flask, request
from flask_cors import CORS
from dotenv import load_dotenv
from openai import OpenAI
import os

load_dotenv()

app = Flask(__name__)

CORS(app)

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

@app.route("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }

@app.route("/generate-questions", methods=["POST"])
def generate_questions():

    data = request.get_json()

    addictions = data.get("addictions", [])

    question_bank = {

        "Social Media": [
            "How many hours do you spend on social media daily?",
            "Do you check notifications immediately after waking up?",
            "Does social media affect your concentration or productivity?",
            "Do you compare yourself with others online?"
        ],

        "Gaming": [
            "How many hours do you game every day?",
            "Do you ignore responsibilities because of gaming?",
            "Do you feel irritated when unable to play games?",
            "Has gaming affected your sleep schedule?"
        ],

        "Sleep Procrastination": [
            "How late do you usually sleep at night?",
            "Do you use your phone before sleeping?",
            "Do you delay sleep even when tired?",
            "Does lack of sleep affect your daytime energy?"
        ],

        "Doom Scrolling": [
            "How often do you scroll without noticing time passing?",
            "Do negative posts affect your emotional state?",
            "Do you scroll when feeling stressed or anxious?",
            "Does scrolling make you mentally exhausted?"
        ],

        "Smoking, Alcohol, or Substances": [
            "How many cigarettes do you smoke daily?",
            "Do stressful situations increase Smoking, Alcohol, or Substances cravings?",
            "Have you attempted quitting Smoking, Alcohol, or Substances before?",
            "Do you feel dependent on Smoking, Alcohol, or Substances emotionally?"
        ],

        "Junk Food": [
            "How often do you consume junk food weekly?",
            "Do emotions influence your eating habits?",
            "Do you eat unhealthy food while stressed?",
            "Has junk food affected your physical health?"
        ],

        "Adult Content Dependency": [
            "Do you feel emotionally dependent on digital content?",
            "Has this habit affected your mental focus?",
            "Do you feel guilt after consuming such content?",
            "Have you tried reducing this habit before?"
        ],

        "Others": [
            "How long have you struggled with this habit?",
            "Does this habit affect your emotional health?",
            "Do you find it difficult to stop this habit?",
            "Does this behavior affect your relationships?"
        ]
    }

    questions = []

    for addiction in addictions:

        if addiction in question_bank:

            questions.extend(question_bank[addiction])

    return {
        "questions": questions
    }

@app.route("/analyze-recovery", methods=["POST"])
def analyze_recovery():

    try:

        data = request.get_json(force=True)

        answers = data.get("answers", {})
        addictions = data.get("addictions", [])

        combined_text = " ".join(
            str(answer).lower()
            for answer in answers.values()
        )

        dependency_score = 0
        emotional_score = 0
        control_loss_score = 0
        relapse_score = 0

        # DEPENDENCY
        dependency_patterns = [
            "can't stop",
            "cannot stop",
            "daily",
            "everyday",
            "urge",
            "craving",
            "need it",
            "dependent"
        ]

        # EMOTIONAL
        emotional_patterns = [
            "stress",
            "anxiety",
            "lonely",
            "sad",
            "depressed",
            "overwhelmed"
        ]

        # CONTROL LOSS
        control_patterns = [
            "all night",
            "many hours",
            "too much",
            "whole day",
            "cannot control",
            "hide it"
        ]

        # RELAPSE
        relapse_patterns = [
            "tried quitting",
            "relapse",
            "failed",
            "again"
        ]

        for word in dependency_patterns:
            if word in combined_text:
                dependency_score += 10

        for word in emotional_patterns:
            if word in combined_text:
                emotional_score += 8

        for word in control_patterns:
            if word in combined_text:
                control_loss_score += 12

        for word in relapse_patterns:
            if word in combined_text:
                relapse_score += 15

        addiction_specific_score = 0

        for addiction in addictions:

            if addiction == "Smoking, Alcohol, or Substances":

                if "cigarette" in combined_text:
                    addiction_specific_score += 20

                if "smoke" in combined_text:
                    addiction_specific_score += 15

            elif addiction == "Gaming":

                if "late night" in combined_text:
                    addiction_specific_score += 15

            elif addiction == "Social Media":

                if "notifications" in combined_text:
                    addiction_specific_score += 15

        total_score = (
            dependency_score +
            emotional_score +
            control_loss_score +
            relapse_score +
            addiction_specific_score
        )

        severity = "Low"

        if total_score >= 80:
            severity = "High"

        elif total_score >= 40:
            severity = "Moderate"

        readiness = "Resistant"

        if "trying" in combined_text:
            readiness = "Attempting Recovery"

        if "want to quit" in combined_text:
            readiness = "Motivated"

        return {
            "severity": severity,
            "score": total_score,
            "recovery_readiness": readiness
        }

    except Exception as e:

        print(e)

        return {
            "severity": "Error",
            "score": 0,
            "recovery_readiness": str(e)
        }

if __name__ == "__main__":
    app.run(debug=True)