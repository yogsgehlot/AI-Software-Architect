"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

interface GenerateButtonProps {
    onGenerate: () => void;
    loading: boolean;
}

export default function GenerateButton({ onGenerate, loading, }: GenerateButtonProps) {
    return (
        <div className="flex justify-end">
            <Button size="lg" className="gap-2" onClick={onGenerate} disabled={loading} >
                {loading ?
                    (
                        <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles className="h-5 w-5" />
                            Generate Architecture
                        </>
                    )}
            </Button>
        </div>
    );
}