from src.database.database import SessionLocal

from src.database.models import (
    Conversation,
    Message
)

from src.database.crud import (
    ConversationCRUD,
    MessageCRUD
)

db = SessionLocal()

conversation = Conversation(

    project_id=1,

    title="Food Delivery Discussion"

)

conversation = ConversationCRUD.create(

    db,

    conversation

)

print(conversation.id)

message = Message(

    conversation_id=conversation.id,

    role="user",

    content="Replace RabbitMQ with Kafka."

)

MessageCRUD.create(

    db,

    message

)

messages = MessageCRUD.get_conversation_messages(

    db,

    conversation.id

)

print(messages)

db.close()