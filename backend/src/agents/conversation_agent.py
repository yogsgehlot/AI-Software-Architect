from src.services.llm_service import (LLMService)
from src.database.crud import (ConversationCRUD,MessageCRUD,ProjectCRUD)
from src.database.models import (Message)
from src.rag.rag_service import (RAGService)
from src.prompts.conversation_prompt import (CONVERSATION_PROMPT)
from src.services.memory_service import (MemoryService)

class ConversationAgent:
    def chat(self,db,conversation_id,user_message):
        conversation = ConversationCRUD.get_by_id(db,conversation_id)
        if conversation is None:
            raise Exception("Conversation not found.")

        project = ProjectCRUD.get_by_id(db,conversation.project_id)
        if project is None:
            raise Exception("Project not found.")

        MessageCRUD.create(db,
            Message(
                conversation_id=conversation.id,
                role="user",
                content=user_message
            )
        )

        messages = MessageCRUD.get_conversation_messages(db,conversation.id)
        summary = conversation.summary or ""
        recent_messages = messages[-10:]
        history = ""

        for message in recent_messages:
            history += (
                f"{message.role}: "
                f"{message.content}\n"
            )

        rag_context = RAGService.retrieve_context(user_message)
        prompt = CONVERSATION_PROMPT.format(
            project=project.architecture_design,
            summary=summary,
            history=history,
            rag_context=rag_context,
            question=user_message
        )

        llm = LLMService.get_llm()
        response = llm.invoke(prompt)
        assistant_text = response.content
        MessageCRUD.create(db,
            Message(
                conversation_id=conversation.id,
                role="assistant",
                content=assistant_text
            )
        )
        total_messages = len(MessageCRUD.get_conversation_messages(db,conversation.id))
        if total_messages % 10 == 0:
            MemoryService.summarize_conversation(db,conversation.id)

        return {
            "conversation_id": conversation.id,
            "response": assistant_text
        }