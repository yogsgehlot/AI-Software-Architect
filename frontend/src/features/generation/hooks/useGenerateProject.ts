"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateProject } from "@/services/project.service";
export function useGenerateProject() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    async function generate(requirement: string) {
        try {
            setLoading(true);
            setError("");
            const result = await generateProject(requirement);
            router.push(`/projects/${result.project_id}`);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }
    return {
        generate,
        loading,
        error
    };
}