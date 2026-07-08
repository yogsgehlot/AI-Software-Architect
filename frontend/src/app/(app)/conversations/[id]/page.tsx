"use client";

import { useParams } from "next/navigation";
import { useConversation } from "@/features/conversation/hooks/useConversation";
import ChatWindow from "@/features/conversation/components/ChatWindow";
import ChatInput from "@/features/conversation/components/ChatInput";

export default function ConversationPage() {
    const params = useParams();
    const id = Number(params.id);
    const { conversation, loading, send, } = useConversation(id);
    if (loading) { return <div>Loading...</div>; }

    return (
        <div className="flex h-[80vh] flex-col">
            <ChatWindow messages={conversation.messages} />
            <ChatInput onSend={send} />
        </div>
    );
}