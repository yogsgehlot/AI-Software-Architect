"use client";

import ProjectGrid from "@/features/projects/components/ProjectGrid";
import LoadingProjects from "@/features/projects/components/LoadingProjects";
import EmptyProjects from "@/features/projects/components/EmptyProjects";
import ProjectSearch from "@/features/projects/components/ProjectSearch";
import { useProjects } from "@/features/projects/hooks/useProjects";

export default function ProjectsPage() {
    const { projects, loading, search, setSearch } = useProjects();
    if (loading) {
        return <LoadingProjects />
    }
    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-bold">Projects</h1>
            <ProjectSearch value={search} onChange={setSearch} />
            {
                projects.length === 0 ? <EmptyProjects /> : <ProjectGrid projects={projects} />
            }
        </div>
    )
}