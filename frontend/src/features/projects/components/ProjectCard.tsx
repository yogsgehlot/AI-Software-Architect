import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProjectCard({ project }: { project: any }) {

    return (
        <Card>
            <CardHeader>
                <CardTitle>{project.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="line-clamp-3">{project.requirement}</p>
                <Badge>{project.status ?? project.generation_status}</Badge>
                <div>
                    <Link href={`/projects/${project.id}`}>
                        <Button>Open Project</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    )
}