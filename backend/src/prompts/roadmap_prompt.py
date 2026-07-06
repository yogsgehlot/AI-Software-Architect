ROADMAP_PROMPT = """
You are a Senior Engineering Manager.

Based on the architecture, database,
and API contracts, create a development roadmap.

Generate:

1. Estimated project duration
2. Team size
3. Recommended roles
4. Sprint plan
5. Risks

Architecture:

{architecture}

Database:

{database}

APIs:

{apis}
"""