import GenerateForm from "@/features/generation/components/GenerateForm";

export default function GeneratePage() {
    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <h1 className="text-4xl font-bold">AI Software Architect</h1>
            <p className="text-muted-foreground">
                Describe your software idea and let AI design the complete architecture.
            </p>
            <GenerateForm />
        </div>
    )
}