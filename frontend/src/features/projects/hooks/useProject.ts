"use client";

import { useEffect, useState } from "react";
import { getProject } from "@/services/project.service";
import { Project } from "../types/project";

export function useProject(id: number) {
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        loadProject();
    }, [id]);

    async function loadProject() {
        try {
            setLoading(true);

            const result = await getProject(id);

            setProject(result);

        } finally {
            setLoading(false);
        }
    }

    return {
        project,
        loading,
        reload: loadProject
    };
}