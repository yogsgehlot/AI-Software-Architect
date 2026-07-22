"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/services/project.service";
import { getProjectConversations, createConversation } from "@/services/conversation.service";
import { MessageSquare, FolderOpen, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ProjectItem {
    id: number;
    name: string;
    status: string;
    loadingChat?: boolean;
}

export default function ConversationsPage() {
    const router = useRouter();
    const [projects, setProjects] = useState<ProjectItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProjects(1, "")
            .then((data) => {
                if (data && data.projects) {
                    setProjects(data.projects);
                }
            })
            .catch((err) => {
                console.error("Failed to load projects for chat:", err);
                toast.error("Could not fetch projects list.");
            })
            .finally(() => setLoading(false));
    }, []);

    const handleOpenChat = async (projectId: number) => {
        setProjects(prev => prev.map(p => p.id === projectId ? { ...p, loadingChat: true } : p));
        try {
            const data = await getProjectConversations(projectId);
            if (data && data.conversations && data.conversations.length > 0) {
                router.push(`/conversations/${data.conversations[0].id}`);
            } else {
                const newConv = await createConversation(projectId);
                toast.success("AI Conversation initialized!");
                router.push(`/conversations/${newConv.conversation_id}`);
            }
        } catch (err) {
            console.error("Failed to start project chat:", err);
            toast.error("Could not start discussion session.");
            setProjects(prev => prev.map(p => p.id === projectId ? { ...p, loadingChat: false } : p));
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">AI Conversations</h1>
                <p className="text-muted-foreground mt-1">Select a project design to chat with the AI Software Architect</p>
            </div>

            {loading ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="h-40 animate-pulse bg-secondary/30" />
                    <Card className="h-40 animate-pulse bg-secondary/30" />
                    <Card className="h-40 animate-pulse bg-secondary/30" />
                </div>
            ) : projects.length === 0 ? (
                <Card className="border-dashed p-10 text-center">
                    <CardContent className="space-y-4">
                        <div className="mx-auto w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                            <MessageSquare className="h-6 w-6" />
                        </div>
                        <h2 className="font-semibold text-lg">No Projects Available</h2>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            Generate a system architecture first, and then you can discuss its implementation steps, schema models, and configurations here.
                        </p>
                        <Link href="/generate">
                            <Button className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white">
                                Generate System
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <Card key={project.id} className="hover:border-primary/30 transition-all flex flex-col justify-between shadow-sm">
                            <CardHeader className="pb-2 flex flex-row items-start justify-between gap-3">
                                <div className="space-y-1">
                                    <CardTitle className="text-base font-bold line-clamp-1">{project.name}</CardTitle>
                                    <CardDescription className="text-xs line-clamp-2">
                                        Discuss the database design, REST endpoints, and engineering roadmap.
                                    </CardDescription>
                                </div>
                                <div className="p-2 rounded-md bg-indigo-500/10 text-indigo-500 shrink-0">
                                    <FolderOpen className="h-4.5 w-4.5" />
                                </div>
                            </CardHeader>
                            <CardContent className="pt-2 flex justify-end">
                                <Button 
                                    disabled={project.loadingChat}
                                    onClick={() => handleOpenChat(project.id)}
                                    size="sm"
                                    className="gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                                >
                                    {project.loadingChat ? (
                                        <Loader2 className="h-3 w-3 animate-spin" />
                                    ) : (
                                        <MessageSquare className="h-3.5 w-3.5" />
                                    )}
                                    Open Discussion
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
