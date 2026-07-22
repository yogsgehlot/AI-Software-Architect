"use client";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useGenerateProject } from "../hooks/useGenerateProject";
import GenerationProgress from "./GenerationProgress";
import GenerationError from "./GenerationError";

export default function GenerateForm() {
    const [requirement, setRequirement] = useState("");
    const { generate, loading, error, progress, step } = useGenerateProject();

    return (
        <div className="space-y-6">
            <Textarea
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                className="min-h-[300px]"
                placeholder={`Example:
                            Build an AI-powered Hospital Management System.
                            Requirements:
                            - Patient Management
                            - Doctor Dashboard
                            - Appointment Booking
                            - JWT Authentication
                            - PostgreSQL
                            - Redis
                            - Docker
                            - Flutter Mobile App
                            `}
            />
            <GenerationError message={error} />
            {
                loading &&
                <GenerationProgress progress={progress} step={step} />
            }

            <div className="flex justify-end">
                <Button disabled={loading || requirement.trim().length === 0} onClick={() => generate(requirement)}>
                    Generate Architecture
                </Button>
            </div>
        </div>
    )
}