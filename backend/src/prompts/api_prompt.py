API_PROMPT = """
You are a Senior Backend Architect.

Based on the architecture and database design,
generate REST API contracts.

For each service:

1. Generate endpoint
2. Generate HTTP method
3. Define purpose
4. Define request fields
5. Define response fields

Architecture:

{architecture}

Database:

{database}
"""