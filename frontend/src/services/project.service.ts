import api from "@/lib/api";
import { ENDPOINTS } from "@/lib/endpoints";

export async function generateProject(requirement: string) {
    const response = await api.post(
        ENDPOINTS.PROJECTS.GENERATE,
        {
            requirement
        }
    );

    return response.data.data;
}

export async function getProjects(page = 1, search = "") {
    const response = await api.get(
        ENDPOINTS.PROJECTS.LIST,
        {
            params: {
                page,
                search
            }
        }
    );

    return response.data.data;
}

export async function getProject(id: number) {
    const response = await api.get(
        ENDPOINTS.PROJECTS.DETAILS(id)
    );
    return response.data.data.project;
}

export async function getProjectStats() {
    const response = await api.get(
        ENDPOINTS.PROJECTS.STATS
    );
    return response.data.data;
}