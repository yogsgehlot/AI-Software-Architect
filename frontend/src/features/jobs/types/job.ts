export interface Job {
    id: number;
    project_id: number;
    status: string;
    progress: number;
    current_step: string;
    created_at: string;
}