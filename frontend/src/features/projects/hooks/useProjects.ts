"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/services/project.service";
import { Project } from "../types/project";

export function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    async function loadProjects() {
        try {
            setLoading(true);
            const result = await getProjects();
            setProjects(result.projects ?? []);
            setTotal(result.total ?? 0);
        }

        finally {
            setLoading(false);

        }
    }

    useEffect(() => {
        loadProjects();
    }, []);

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase())
    );

    return {
        projects: filteredProjects,
        loading,
        search,
        setSearch,
        page,
        total,
        reload: loadProjects
    };
}