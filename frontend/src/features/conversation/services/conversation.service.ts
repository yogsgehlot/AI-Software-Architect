import api from "@/lib/api";

export async function getConversation(id: number) {
    const response = await api.get(`/conversations/${id}`);
    return response.data;
}

export async function sendMessage(conversationId: number, message: string) {
    const response = await api.post(`/conversations/${conversationId}/messages`, { message, });
    return response.data;
}