export interface Message {
    id: number;
    role: "user" | "assistant";
    content: string;
    created_at: string;
}

export interface Conversation {
    id: number;
    project_id: number;
    title: string;
    messages: Message[];
}