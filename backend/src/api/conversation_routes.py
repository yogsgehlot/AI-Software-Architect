from fastapi import (APIRouter,Depends,HTTPException)
from sqlalchemy.orm import Session
from src.database.database import get_db
from src.api.auth_dependency import get_current_user
from src.database.models import (Conversation,Message)
from src.database.crud import (ConversationCRUD,MessageCRUD,ProjectCRUD)
from src.models.request_models import (MessageRequest)
from src.agents.conversation_agent import (ConversationAgent)

router = APIRouter(prefix="/conversations",tags=["Conversations"])

@router.post("/projects/{project_id}")
def create_conversation(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    conversation = Conversation(project_id=project.id,title=f"{project.name} Discussion")
    conversation = ConversationCRUD.create(db,conversation)

    return {
        "success": True,
        "message": "Conversation created successfully",
        "data": {
            "conversation_id": conversation.id,
            "title": conversation.title
        }
    }
    
@router.get("/projects/{project_id}")
def get_project_conversations(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    conversations = (ConversationCRUD.get_project_conversations(db,project_id))

    return {
        "success": True,
        "message": "Conversations list retrieved successfully",
        "data": {
            "count": len(conversations),
            "conversations": conversations
        }
    }

@router.get("/{conversation_id}")
def get_conversation(conversation_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    conversation = (ConversationCRUD.get_by_id(db,conversation_id))

    if conversation is None:
        raise HTTPException(status_code=404,detail="Conversation not found.")

    return {
        "success": True,
        "message": "Conversation details retrieved successfully",
        "data": {
            "conversation": conversation
        }
    }

@router.delete("/{conversation_id}")
def delete_conversation(conversation_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    conversation = (ConversationCRUD.delete(db,conversation_id))

    if conversation is None:
        raise HTTPException(status_code=404,detail="Conversation not found.")

    return {
        "success": True,
        "message": "Conversation deleted successfully",
        "data": None
    }

@router.post("/{conversation_id}/chat")
def chat(conversation_id: int,request: MessageRequest,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    agent = ConversationAgent()
    result = agent.chat(db,conversation_id,request.content)

    return {
        "success": True,
        "message": "Chat response generated successfully",
        "data": {
            "conversation_id": result["conversation_id"],
            "response": result["response"]
        }
    }
    
@router.get("/{conversation_id}/messages")
def get_messages(conversation_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    messages = (MessageCRUD.get_conversation_messages(db,conversation_id))

    return {
        "success": True,
        "message": "Messages retrieved successfully",
        "data": {
            "count": len(messages),
            "messages": messages
        }
    }


