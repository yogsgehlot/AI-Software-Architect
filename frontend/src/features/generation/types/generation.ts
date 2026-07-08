export interface GenerateRequest {
    requirement: string;
}

export interface GenerateResponse {
    success: boolean;
    project_id: number;
    project_name: string;
    status: string;
    requirement_analysis: unknown;
    architecture: unknown;
    database: unknown;
    api_contracts: unknown;
    engineering_plan: unknown;
    roadmap: unknown;
    cost_estimation: unknown;
    report: string;
    diagram: string;
    downloads: {
        project: string;
        zip: string;
    };
}