"use client";

import { useParams } from "next/navigation";
import { useProject } from "@/features/projects/hooks/useProject";
import ProjectHeader from "@/features/projects/components/ProjectHeader";
import ProjectTabs from "@/features/projects/components/ProjectTabs";
import ProjectSkeleton from "@/components/skeletons/ProjectSkeleton";

export default function ProjectPage() {
    const params = useParams();
    const id = Number(params.id);
    const { project, loading, } = useProject(id);

    if (loading) {
        return <div><ProjectSkeleton /></div>;
    }

    if (!project) {
        return <div>Project not found.</div>;
    }

    return (
        <div className="space-y-8">

            <ProjectHeader
                projectId={id}
                name={project.name}
                status={project.status ?? project.generation_status}
            />

            <ProjectTabs project={project} />

        </div>
    );
}