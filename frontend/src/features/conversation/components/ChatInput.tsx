"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
interface Props {
    loading: boolean;
    onSend: (message: string) => void;
}

export default function ChatInput({ loading, onSend }: Props) {
    const [message, setMessage] = useState("");
    return (
        <div className="mt-6 flex gap-4">
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask anything about your architecture..." />
            <Button disabled={loading} onClick={() => {
                if (!message.trim()) return;
                onSend(message);
                setMessage("");
            }}
            >
                Send
            </Button>
        </div>
    )

}