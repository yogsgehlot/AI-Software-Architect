export interface GenerationJob {
    id:number;
    status:string;
    progress:number;
    current_step:string;
    project_id?:number;
    error?:string;
}