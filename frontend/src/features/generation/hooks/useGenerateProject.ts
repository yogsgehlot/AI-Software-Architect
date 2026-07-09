"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { generateProject } from "@/services/project.service";

export function useGenerateProject() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function generate(requirement: string) {
        if (!requirement.trim()) {
            toast.error("Please enter a project requirement.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            const result = await generateProject(requirement);
            toast.success("Architecture generated successfully.");
            router.push(`/projects/${result.project_id}`);
        } catch (err) {
            let message = "Something went wrong.";
            if (err instanceof AxiosError) {
                message =
                    err.response?.data?.detail ??
                    err.response?.data?.message ??
                    err.message;
            }

            setError(message);
            toast.error(message);

        } finally {
            setLoading(false);
        }
    }

    return {
        generate,
        loading,
        error,
    };
}