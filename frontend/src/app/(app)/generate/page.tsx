"use client"
import GenerationHeader from "@/features/generation/components/GenerationHeader";
import RequirementEditor from "@/features/generation/components/RequirementEditor";
import PromptExamples from "@/features/generation/components/PromptExamples";
import GenerationOptions from "@/features/generation/components/GenerationOptions";
import GenerateButton from "@/features/generation/components/GenerateButton";
import { useGeneration } from "@/features/generation/hooks/useGeneration";
import ProgressTimeline from "@/features/generation/components/ProgressTimeline";

export default function GeneratePage() {
    const { generate, loading, progress, currentStep } = useGeneration();
    const handleGenerate = () => {generate("");};

    return (
        <div className="mx-auto max-w-6xl space-y-8">
            <GenerationHeader />
            <RequirementEditor />
            <PromptExamples />
            <GenerationOptions />
            <GenerateButton onGenerate={handleGenerate} loading={loading}/>
            {loading && (<ProgressTimeline progress={progress} step={currentStep} />)}
        </div>
    );
}