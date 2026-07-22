"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProjects } from "@/services/project.service";
import { Project } from "@/features/projects/types/project";
import { FolderOpen, ArrowRight } from "lucide-react";

export default function RecentProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProjects(1, "")
            .then((data) => {
                if (data.projects) {
                    // Get the most recent 3 projects
                    setProjects(data.projects.slice(0, 3));
                }
            })
            .catch((err) => console.error("Failed to load recent projects", err))
            .finally(() => setLoading(false));
    }, []);

    const getStatusBadge = (status: string) => {
        const s = status?.toUpperCase() || "PENDING";
        switch (s) {
            case "COMPLETED":
                return <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 border-emerald-500/20">{status}</Badge>;
            case "FAILED":
                return <Badge variant="destructive">{status}</Badge>;
            default:
                return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/15 border-amber-500/20">{status}</Badge>;
        }
    };

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div>
                    <CardTitle className="text-lg font-semibold">Recent Projects</CardTitle>
                    <CardDescription>Your recently designed software architectures</CardDescription>
                </div>
                <Link href="/projects" className="text-xs text-indigo-500 flex items-center gap-1 hover:underline">
                    View all <ArrowRight className="h-3 w-3" />
                </Link>
            </CardHeader>

            <CardContent>
                {loading ? (
                    <div className="space-y-3">
                        <div className="h-16 w-full animate-pulse bg-secondary/30 rounded-lg" />
                        <div className="h-16 w-full animate-pulse bg-secondary/30 rounded-lg" />
                    </div>
                ) : projects.length === 0 ? (
                    <div className="text-center py-6 text-sm text-muted-foreground">
                        No projects generated yet. Click &quot;Generate&quot; to begin.
                    </div>
                ) : (
                    <div className="space-y-3">
                        {projects.map((project) => (
                            <Link key={project.id} href={`/projects/${project.id}`} className="block">
                                <div className="flex items-center justify-between rounded-lg border bg-card hover:bg-secondary/15 transition-colors p-4 cursor-pointer">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="p-2 rounded-md bg-indigo-500/10 text-indigo-500 shrink-0">
                                            <FolderOpen className="h-4.5 w-4.5" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-medium text-sm text-foreground truncate">{project.name}</h3>
                                            <p className="text-xs text-muted-foreground truncate leading-normal">
                                                {project.architecture_design?.architecture_style || "System Blueprint"}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="shrink-0 pl-3">
                                        {getStatusBadge(project.status)}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}