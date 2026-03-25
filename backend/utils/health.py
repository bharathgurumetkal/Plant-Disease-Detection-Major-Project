# utils/health.py

def calculate_health_score(severity_percentage):
    return round(max(0, 100 - severity_percentage), 2)
