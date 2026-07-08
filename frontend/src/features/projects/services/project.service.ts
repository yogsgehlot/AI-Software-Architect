import api from "@/lib/api";
import { Project } from "../types/project";

export async function getProjects(): Promise<Project[]> {
    const response = await api.get("/projects");
    return response.data;
}

export async function getProject(id: number): Promise<Project> {
    const response = await api.get(`/projects/${id}`);
    return response.data;
}