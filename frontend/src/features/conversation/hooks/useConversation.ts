"use client";

import { useEffect, useState } from "react";
import { getConversation, sendMessage, } from "../services/conversation.service";

export function useConversation(id: number) {
    const [conversation, setConversation] = useState<any>();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        loadConversation();
    }, [id]);

    async function loadConversation() {
        const data = await getConversation(id);
        setConversation(data);
        setLoading(false);
    }

    async function send(text: string) {
        await sendMessage(id, text);
        await loadConversation();
    }

    return { conversation, loading, send, };
}