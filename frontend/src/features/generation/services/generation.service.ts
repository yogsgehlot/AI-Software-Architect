import api from "@/lib/api";

export async function generateProject(requirement: string) {
    const response = await api.post(
        "/generate-system",
        {
            requirement
        }
    );
    return response.data;
}

export async function getJobStatus(jobId: number) {
    const response = await api.get(`/jobs/${jobId}`);
    return response.data;

}