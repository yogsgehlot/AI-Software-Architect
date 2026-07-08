import api from "@/lib/api";

export async function downloadProject(id: number) {
    return api.get(`/projects/${id}/download`, {
        responseType: "blob",
    });
}

export async function downloadReport(id: number) {
    return api.get(`/projects/${id}/report`, {
        responseType: "blob",
    });
}