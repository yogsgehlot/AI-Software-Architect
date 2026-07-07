import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RecentProjects() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Projects</CardTitle>
            </CardHeader>

            <CardContent>
                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h3 className="font-medium">Food Delivery Platform</h3>
                            <p className="text-sm text-muted-foreground">FastAPI + Next.js + Flutter</p>
                        </div>

                        <span className="rounded bg-green-500/10 px-3 py-1 text-sm text-green-600">Completed</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}