import { Card, CardContent } from "@/components/ui/card";

export default function GenerationOptions() {
    return (
        <Card>
            <CardContent className="grid gap-6 p-6 md:grid-cols-3">
                <div>
                    <p className="text-sm text-muted-foreground">Backend</p>
                    <h3 className="font-medium">FastAPI</h3>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">AI Model</p>
                    <h3 className="font-medium">Gemini</h3>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">Output</p>
                    <h3 className="font-medium">Complete Architecture</h3>
                </div>

            </CardContent>
        </Card>
    )
}