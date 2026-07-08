"use client";

import { useEffect, useState } from "react";
import { getProject } from "../services/project.service";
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
            const data = await getProject(id);
            setProject(data);
        } finally {
            setLoading(false);
        }
    }

    return {
        project,
        loading,
    };
}