import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function GenerationProgress() {
    return (
        <Card>
            <CardContent className="flex items-center gap-4 p-6">
                <Loader2 className="h-6 w-6 animate-spin" />
                <div>
                    <h3 className="font-semibold">
                        Generating Architecture
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        AI agents are analysing your requirements...
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}