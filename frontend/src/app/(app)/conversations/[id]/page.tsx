"use client";

import { useParams } from "next/navigation";
import ChatWindow from "@/features/conversation/components/ChatWindow";
import ChatInput from "@/features/conversation/components/ChatInput";
import TypingIndicator from "@/features/conversation/components/TypingIndicator";
import { useConversation } from "@/features/conversation/hooks/useConversation";

export default function ConversationPage() {
    const params = useParams();
    const id = Number(params.id);
    const { conversation, loading, sending, send } = useConversation(id);
    if (loading) {
        return <>Loading...</>
    }

    return (
        <div className="flex h-[80vh] flex-col gap-6">
            <h1 className="text-3xl font-bold">
                AI Conversation
            </h1>
            <ChatWindow messages={conversation.messages} />
            {
                sending &&
                <TypingIndicator />
            }

            <ChatInput loading={sending} onSend={send} />
        </div>
    )
}