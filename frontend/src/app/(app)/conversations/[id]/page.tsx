"use client";

import { useParams } from "next/navigation";
import ChatWindow from "@/features/conversation/components/ChatWindow";
import ChatInput from "@/features/conversation/components/ChatInput";
import TypingIndicator from "@/features/conversation/components/TypingIndicator";
import { useConversation } from "@/features/conversation/hooks/useConversation";
import { Skeleton } from "@/components/ui/skeleton";

export default function ConversationPage() {
    const params = useParams();
    const id = Number(params.id);
    const { conversation, loading, sending, send } = useConversation(id);

    if (loading) {
        return (
            <div className="flex h-[80vh] flex-col gap-6 p-6">
                <Skeleton className="h-8 w-1/4 rounded" />
                <div className="flex-1 space-y-4">
                    <Skeleton className="h-12 w-2/3 rounded-lg" />
                    <Skeleton className="h-12 w-1/2 rounded-lg ml-auto" />
                    <Skeleton className="h-16 w-3/4 rounded-lg" />
                </div>
                <Skeleton className="h-12 w-full rounded-md" />
            </div>
        );
    }

    if (!conversation) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <p className="text-zinc-400 text-sm">Conversation not found or failed to load.</p>
            </div>
        );
    }

    return (
        <div className="flex h-[80vh] flex-col gap-6">
            <h1 className="text-3xl font-bold">
                AI Conversation
            </h1>
            <ChatWindow messages={conversation.messages || []} />
            {
                sending &&
                <TypingIndicator />
            }

            <ChatInput loading={sending} onSend={send} />
        </div>
    );
}