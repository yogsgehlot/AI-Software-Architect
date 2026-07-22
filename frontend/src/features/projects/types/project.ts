export interface Project {
    id: number;
    name: string;
    requirement: string;
    status: string;
    generation_status?: string; // Fallback / legacy support
    created_at: string;
    updated_at: string;
    architecture_design?: any;
    database_design?: any;
    api_design?: any;
    engineering_plan?: any;
    roadmap?: any;
    roadmap_design?: any; // Fallback / legacy support
    report: string;
    diagram_path: string;
}