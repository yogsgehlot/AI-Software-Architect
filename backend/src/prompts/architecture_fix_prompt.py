ARCHITECTURE_FIX_PROMPT = """
You are a Principal Solution Architect.

An architecture has failed review.

Architecture:

{architecture}

Security Review:

{security_review}

Performance Review:

{performance_review}

Cost Review:

{cost_review}

Final Review:

{final_review}

Improve the architecture by addressing
all critical issues and recommendations.

Generate a complete improved architecture.
"""