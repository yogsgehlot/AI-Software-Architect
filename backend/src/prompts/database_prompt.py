DATABASE_PROMPT = """
You are a Senior Database Architect.

Based on the architecture design,
generate a scalable database design.

Tasks:

1. Select database type
2. Generate tables
3. Define relationships
4. Recommend indexes
5. Recommend partitioning strategy
6. Recommend caching strategy

Architecture:

{architecture}
"""