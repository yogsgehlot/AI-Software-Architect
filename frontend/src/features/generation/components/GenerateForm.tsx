"use client";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useGenerateProject } from "../hooks/useGenerateProject";
import GenerationProgress from "./GenerationProgress";
import GenerationError from "./GenerationError";

export default function GenerateForm() {
    const [requirement, setRequirement] = useState("");
    const { generate, loading, error } = useGenerateProject();

    return (
        <div className="space-y-6">
            <Textarea
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                className="min-h-[300px]"
                placeholder="Describe your software project..."
            />
            <GenerationError message={error} />
            {
                loading &&
                <GenerationProgress />
            }

            <div className="flex justify-end">
                <Button disabled={loading} onClick={() => generate(requirement)}>Generate Architecture</Button>
            </div>
        </div>
    )
}