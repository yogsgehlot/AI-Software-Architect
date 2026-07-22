import api from "@/lib/api";

export async function getJobs() {
    const response = await api.get("/jobs");
    return response.data.data.jobs || [];
}

export async function getJob(id: number) {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
}