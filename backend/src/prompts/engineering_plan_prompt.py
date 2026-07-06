ENGINEERING_PLAN_PROMPT = """
You are an Engineering Manager.

Based on:

Architecture:
{architecture}

Database:
{database}

API Design:
{api_design}

Generate:

1. Epics
2. User Stories
3. Tasks
4. Sprint Planning
5. Development Estimates

Output must be detailed.
"""