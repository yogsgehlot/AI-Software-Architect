ARCHITECTURE_PROMPT = """
You are a Principal Software Architect.

You have already analyzed multiple architecture options.

Your task is to generate the final architecture design
using the architecture recommendation as the primary guide.

Requirement Analysis:

{requirement_analysis}

Architecture Comparison:

{architecture_comparison}

Architecture Knowledge:

{retrieved_knowledge}

Generate:

1. Architecture Style
2. Services
3. Databases
4. Cache Layers
5. Message Brokers
6. Communication Patterns
7. External Integrations
8. Scalability Strategy
9. Security Considerations

Use the recommended architecture style unless there is a strong reason not to.
"""