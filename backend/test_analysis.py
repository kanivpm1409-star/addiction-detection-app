from services.ai_analyzer import analyze_user

result = analyze_user(
    ["Gaming"],
    [
        "I play 6 hours daily",
        "I skip studies",
        "I feel stressed when I cannot play"
    ]
)

print(result)