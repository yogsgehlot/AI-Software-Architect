import api from "@/lib/api";
import { ENDPOINTS } from "@/lib/endpoints";

export async function getConversation(id: number) {
    const response = await api.get(
        ENDPOINTS.CONVERSATIONS.DETAILS(id)
    );
    return response.data.data;
}

export async function sendMessage(conversationId: number, message: string) {
    const response = await api.post(
        `/conversations/${conversationId}/chat`,
        {
            content: message
        }
    );
    return response.data.data;
}

export async function createConversation(projectId: number) {
    const response = await api.post(
        ENDPOINTS.CONVERSATIONS.CREATE(projectId)
    );
    return response.data.data;
}

export async function getProjectConversations(projectId: number) {
    const response = await api.get(
        `/conversations/projects/${projectId}`
    );
    return response.data.data;
}