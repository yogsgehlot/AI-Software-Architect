"use client";

import { useEffect, useState } from "react";
import { getConversation, sendMessage } from "@/services/conversation.service";

export function useConversation(conversationId: number) {
    const [conversation, setConversation] = useState<any>();
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        if (conversationId) {
            loadConversation();
        }
    }, [conversationId]);

    async function loadConversation() {
        const result = await getConversation(conversationId);
        setConversation(result);
        setLoading(false);
    }

    async function send(text: string) {
        setSending(true);
        await sendMessage(conversationId, text);
        await loadConversation();
        setSending(false);
    }

    return {
        conversation,
        loading,
        sending,
        send
    };
}