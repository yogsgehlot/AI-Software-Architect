"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { generateProject } from "@/services/project.service";
import { getJob } from "@/features/jobs/services/job.service";

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 120; // 6 minutes max

export function useGenerateProject() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [progress, setProgress] = useState(0);
    const [step, setStep] = useState("");

    async function generate(requirement: string) {
        if (!requirement.trim()) {
            toast.error("Please enter a project requirement.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setProgress(5);
            setStep("Starting AI pipeline...");

            // Step 1: kick off the job — returns instantly
            const result = await generateProject(requirement);
            const jobId = result.job_id;

            if (!jobId) {
                throw new Error("No job ID returned from server.");
            }

            toast.info("Generation started — this may take a few minutes.");
            setProgress(10);

            // Step 2: poll for completion
            let attempts = 0;
            while (attempts < MAX_POLL_ATTEMPTS) {
                await new Promise((res) => setTimeout(res, POLL_INTERVAL_MS));
                attempts++;

                const job = await getJob(jobId);
                setStep(job.current_step || "Processing...");
                setProgress(job.progress || 10);

                if (job.status === "COMPLETED") {
                    setProgress(100);
                    toast.success("Architecture generated successfully!");
                    if (job.project_id) {
                        router.push(`/projects/${job.project_id}`);
                    } else {
                        router.push("/projects");
                    }
                    return;
                }

                if (job.status === "FAILED") {
                    throw new Error(job.error_message || "Generation failed.");
                }
            }

            throw new Error("Generation timed out. Please check the Jobs page for status.");
        } catch (err) {
            let message = "Something went wrong.";
            if (err instanceof AxiosError) {
                message =
                    err.response?.data?.error?.message ??
                    err.response?.data?.message ??
                    err.message;
            } else if (err instanceof Error) {
                message = err.message;
            }

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
            setProgress(0);
            setStep("");
        }
    }

    return {
        generate,
        loading,
        error,
        progress,
        step,
    };
}