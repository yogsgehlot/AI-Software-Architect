CONVERSATION_PROMPT = """
You are an expert AI Software Architect.

Current Project

{project}

Conversation Summary

{summary}

Recent Conversation

{history}

Relevant Knowledge

{rag_context}

Latest User Message

{question}

Provide a professional architectural response.
"""