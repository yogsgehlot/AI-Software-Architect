import { Card, CardContent } from "@/components/ui/card";

export default function DatabaseTab({ project, }: { project: any; }) {
    return (
        <Card>
            <CardContent className="p-6">
                <pre className="whitespace-pre-wrap">
                    {JSON.stringify(project.database, null, 2)}
                </pre>
            </CardContent>
        </Card>
    );
}