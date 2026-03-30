import spacy

nlp = spacy.load("en_core_web_sm")

SKILLS_DB = [
    "python", "java", "c++", "javascript",
    "react", "node", "html", "css",
    "machine learning", "data analysis",
    "sql", "excel", "pandas", "numpy",
    "git", "docker", "aws"
]

COMPANY_REQUIREMENTS = {
    "Google": ["python", "machine learning", "data structures", "algorithms"],
    "Amazon": ["java", "aws", "system design", "sql"],
    "Microsoft": ["c++", "azure", "data structures"],
    "Startups": ["react", "node", "mongodb", "javascript"]
}

def extract_skills(text):
    doc = nlp(text)
    skills = []

    for token in doc:
        if token.text.lower() in SKILLS_DB:
            skills.append(token.text.lower())

    return list(set(skills))


def calculate_score(skills):
    return min(len(skills) * 7, 100)


def check_company_eligibility(skills):
    result = {}

    for company, reqs in COMPANY_REQUIREMENTS.items():
        match = len(set(skills) & set(reqs))
        percentage = int((match / len(reqs)) * 100)
        result[company] = percentage

    return result


def ai_feedback(score):
    if score > 70:
        return "🔥 Strong profile! Ready for top companies."
    elif score > 40:
        return "⚡ Good, but improve with more projects."
    else:
        return "❌ Weak profile. Add more skills & projects."


def analyze_resume(text):
    skills = extract_skills(text)
    score = calculate_score(skills)
    companies = check_company_eligibility(skills)
    feedback = ai_feedback(score)

    return {
        "score": score,
        "skills": skills,
        "companies": companies,
        "feedback": feedback
    }