import { Card, CardContent } from "@/components/ui/card";

export default function OverviewTab({ project, }: { project: any; }) {
    return (
        <Card>
            <CardContent className="p-6">
                <h2 className="mb-3 text-xl font-semibold">Requirement</h2>
                <p>{project.requirement}</p>
            </CardContent>
        </Card>
    );
}