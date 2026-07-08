import { Card, CardContent } from "@/components/ui/card";

export default function ReportTab({ project, }: { project: any; }) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="whitespace-pre-wrap">{project.report}</div>
            </CardContent>
        </Card>
    );
}