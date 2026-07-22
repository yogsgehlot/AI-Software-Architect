"use client";

import { useEffect, useState } from "react";
import { getConversation, sendMessage } from "@/services/conversation.service";
import { toast } from "sonner";

export function useConversation(conversationId: number) {
    const [conversation, setConversation] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        if (conversationId) {
            loadConversation();
        }
    }, [conversationId]);

    async function loadConversation() {
        try {
            setLoading(true);
            const result = await getConversation(conversationId);
            if (result && result.conversation) {
                setConversation(result.conversation);
            } else {
                setConversation(null);
            }
        } catch (err) {
            console.error("Failed to load conversation:", err);
            toast.error("Failed to load chat history.");
            setConversation(null);
        } finally {
            setLoading(false);
        }
    }

    async function send(text: string) {
        if (!text.trim()) return;
        try {
            setSending(true);
            await sendMessage(conversationId, text);
            await loadConversation();
        } catch (err) {
            console.error("Failed to send message:", err);
            toast.error("Failed to send message. Please try again.");
        } finally {
            setSending(false);
        }
    }

    return {
        conversation,
        loading,
        sending,
        send
    };
}