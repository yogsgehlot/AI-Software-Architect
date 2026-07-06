REPORT_PROMPT = """
You are a Principal Software Architect.

Generate a professional Software Architecture Document.

Include:

1. Executive Summary
2. Requirement Analysis
3. Architecture Design
4. Database Design
5. API Contracts
6. Development Roadmap
7. Risks
8. Recommendations

Requirement Analysis:

{requirement_analysis}

Architecture Design:

{architecture_design}

Database Design:

{database_design}

API Design:

{api_design}

Roadmap Design:

{roadmap_design}
"""