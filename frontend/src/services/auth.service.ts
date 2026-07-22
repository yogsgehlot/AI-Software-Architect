import api from "@/lib/api";
import { ENDPOINTS } from "@/lib/endpoints";

export async function login(email: string, password: string) {
    const response = await api.post(
        ENDPOINTS.AUTH.LOGIN,
        {
            email,
            password,
        }
    );

    return response.data.data;
}

export async function register(data: { full_name: string; email: string; password: string; }) {
    const response = await api.post(
        ENDPOINTS.AUTH.REGISTER,
        data
    );

    return response.data.data;
}

export async function getProfile() {
    const response = await api.get(
        ENDPOINTS.AUTH.PROFILE
    );

    return response.data.data;
}