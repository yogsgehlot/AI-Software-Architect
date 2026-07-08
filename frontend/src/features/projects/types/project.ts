export interface Project {
    id: number;
    project_name: string;
    requirement: string;

    architecture: unknown;
    database: unknown;
    api_contracts: unknown;
    roadmap: unknown;
    engineering_plan: unknown;
    report: string;
    diagram: string;

    generation_status: string;
}