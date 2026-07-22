import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface Props {
    progress?: number;
    step?: string;
}

export default function GenerationProgress({ progress = 0, step = "" }: Props) {
    return (
        <Card className="border border-primary/20 bg-primary/5">
            <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin text-primary shrink-0" />
                    <div>
                        <h3 className="font-semibold text-sm">Generating Architecture</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            {step || "AI agents are analysing your requirements..."}
                        </p>
                    </div>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-primary h-2 rounded-full transition-all duration-700 ease-in-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-xs text-muted-foreground text-right">{progress}%</p>
            </CardContent>
        </Card>
    );
}