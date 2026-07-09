import api from "@/lib/api";
import { ENDPOINTS } from "@/lib/endpoints";

export async function generateProject(requirement: string) {
    const response = await api.post(
        ENDPOINTS.PROJECTS.GENERATE,
        {
            requirement
        }
    );

    return response.data;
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

    return response.data;
}

export async function getProject(id: number) {
    const response = await api.get(
        ENDPOINTS.PROJECTS.DETAILS(id)
    );
    return response.data.project;
}