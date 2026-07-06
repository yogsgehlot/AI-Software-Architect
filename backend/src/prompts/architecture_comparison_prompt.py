ARCHITECTURE_COMPARISON_PROMPT = """
You are a Principal Solution Architect.

Based on the requirement analysis,
compare multiple architecture styles.

Generate:

1. Modular Monolith
2. Microservices
3. Serverless

For each architecture:

- Pros
- Cons
- Scalability
- Complexity
- Estimated Cost
- Recommended For

Finally provide:

- Best Recommendation
- Reason

Requirement Analysis:

{requirement_analysis}
"""