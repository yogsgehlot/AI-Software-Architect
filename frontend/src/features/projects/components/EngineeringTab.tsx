import { Card, CardContent } from "@/components/ui/card";

export default function EngineeringTab({ project, }: { project: any; }) {
    return (
        <Card>
            <CardContent className="p-6">
                <pre className="whitespace-pre-wrap">
                    {JSON.stringify(project.engineering_plan, null, 2)}
                </pre>
            </CardContent>
        </Card>
    );
}