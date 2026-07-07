from datetime import datetime
from src.services.llm_service import (LLMService)
from src.database.crud import (ConversationCRUD,MessageCRUD)
from src.prompts.memory_prompt import (MEMORY_PROMPT)

class MemoryService:
    @staticmethod
    def summarize_conversation(db,conversation_id):
        messages = MessageCRUD.get_conversation_messages(db,conversation_id)
        history = ""
        for message in messages:
            history += (
                f"{message.role}: "
                f"{message.content}\n"
            )
        
        prompt = MEMORY_PROMPT.format(conversation=history)
        llm = LLMService.get_llm()
        response = llm.invoke(prompt)
        summary = response.content
        conversation = ConversationCRUD.get_by_id(db,conversation_id)
        conversation.summary = summary
        conversation.summary_updated_at = datetime.utcnow()
        db.commit()
        