"use client";
import { useState } from "react";
import { generateProject, getJobStatus } from "../services/generation.service";

export function useGeneration() {
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentStep, setCurrentStep] = useState("");
    const [jobId, setJobId] = useState<number>();

    async function generate(requirement: string) {
        setLoading(true);
        const result = await generateProject(requirement);
        setJobId(result.job_id);
        pollJob(result.job_id);
    }

    async function pollJob(id: number) {
        const interval = setInterval(
            async () => {
                const job = await getJobStatus(id);
                setProgress(job.progress);
                setCurrentStep(job.current_step);
                if (job.status === "COMPLETED") {
                    clearInterval(interval);
                    setLoading(false);
                }
            },
            1000
        );
    }

    return { generate, loading, progress, currentStep }
}