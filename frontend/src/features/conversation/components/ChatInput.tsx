"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface Props {
    onSend: (text: string) => void;
}

export default function ChatInput({ onSend, }: Props) {
    const [message, setMessage] = useState("");

    return (
        <div className="mt-6 flex gap-4">
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask AI about your architecture..." />
            <Button onClick={() => {
                if (!message.trim()) return;
                onSend(message);
                setMessage("");
            }}
            >
                Send
            </Button>
        </div>
    );
}