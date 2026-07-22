"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Loader2 } from "lucide-react";
import { getProjectConversations, createConversation } from "@/services/conversation.service";
import { toast } from "sonner";

interface Props {
    projectId: number;
    name: string;
    status: string;
}

export default function ProjectHeader({ projectId, name, status }: Props) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleStartChat = async () => {
        try {
            setLoading(true);
            // Check if any conversation already exists for this project
            const data = await getProjectConversations(projectId);
            if (data && data.conversations && data.conversations.length > 0) {
                // Redirect to the first conversation
                router.push(`/conversations/${data.conversations[0].id}`);
            } else {
                // Create a new conversation
                const newConv = await createConversation(projectId);
                toast.success("AI Conversation initialized!");
                router.push(`/conversations/${newConv.conversation_id}`);
            }
        } catch (err: any) {
            console.error("Failed to start chat:", err);
            const msg = err?.response?.data?.detail ?? err?.response?.data?.message ?? err?.message ?? "Unknown error";
            toast.error(`Could not start discussion session: ${msg}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-5">
            <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight">{name}</h1>
                <Badge variant="outline" className="px-3 py-1 font-medium bg-indigo-500/5 text-indigo-500 border-indigo-500/20">
                    {status}
                </Badge>
            </div>
            <div className="flex items-center gap-3">
                <Button 
                    disabled={loading} 
                    onClick={handleStartChat}
                    className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                >
                    {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <MessageSquare className="h-4 w-4" />
                    )}
                    Chat with AI
                </Button>
            </div>
        </div>
    );
}