"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/services/project.service";

export function useProjects() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {
        try {
            const result = await getProjects();
            setProjects(result);
        }

        finally {
            setLoading(false);
        }

    }

    const filteredProjects = Array.isArray(projects) ? projects.filter((project: any) => project.name?.toLowerCase().includes(search.toLowerCase())) : [];
    return {
        projects: filteredProjects,
        loading,
        search,
        setSearch
    };
}