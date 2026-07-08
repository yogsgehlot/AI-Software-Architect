import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArchitectureOverview({ architecture, }: { architecture: any; }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Architecture Overview</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                <p><strong>Style:</strong>{" "}{architecture?.architecture_style}</p>
                <p><strong>Description:</strong>{" "}{architecture?.description}</p>
            </CardContent>
        </Card>
    );
}