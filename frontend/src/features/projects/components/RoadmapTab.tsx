import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function RoadmapTab({ project }: { project: any }) {
    const roadmap = project.roadmap || project.roadmap_design;

    if (!roadmap) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No roadmap available.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-8">
            {/* Meta cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card className="flex items-center gap-4 p-5 shadow-sm">
                    <div className="p-3.5 rounded-lg bg-primary/10 text-primary">
                        <Calendar className="h-6 w-6" />
                    </div>
                    <div>
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Duration</span>
                        <div className="text-lg font-bold mt-0.5">{roadmap.estimated_duration || "4 Weeks"}</div>
                    </div>
                </Card>

                <Card className="flex items-center gap-4 p-5 shadow-sm">
                    <div className="p-3.5 rounded-lg bg-blue-500/10 text-blue-600">
                        <Users className="h-6 w-6" />
                    </div>
                    <div>
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Team Size</span>
                        <div className="text-lg font-bold mt-0.5">{roadmap.team_size || 4} Members</div>
                    </div>
                </Card>

                <Card className="flex items-center gap-4 p-5 shadow-sm">
                    <div className="p-3.5 rounded-lg bg-orange-500/10 text-orange-600">
                        <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Identified Risks</span>
                        <div className="text-lg font-bold mt-0.5">{roadmap.risks?.length || 0} Risks</div>
                    </div>
                </Card>
            </div>

            {/* Sprints Timeline */}
            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        Sprint Schedule & Milestones
                    </h3>

                    <div className="relative border-l border-muted ml-3 pl-6 space-y-6">
                        {roadmap.sprints?.map((sprint: any, idx: number) => (
                            <div key={idx} className="relative">
                                {/* Dot */}
                                <div className="absolute -left-[31px] mt-1.5 w-4 h-4 rounded-full border bg-background border-primary flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                </div>
                                <Card className="hover:border-primary/30 transition-colors">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-base font-bold">{sprint.sprint_name}</CardTitle>
                                            <Badge variant="outline" className="text-xs">{sprint.duration || "1 Week"}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4 text-sm">
                                        {sprint.objectives && (
                                            <div>
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Objectives</span>
                                                <ul className="list-disc list-inside mt-1 text-foreground/80 space-y-1 pl-1">
                                                    {sprint.objectives.map((obj: string, oIdx: number) => (
                                                        <li key={oIdx}>{obj}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        {sprint.tasks && (
                                            <div>
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tasks</span>
                                                <div className="flex flex-wrap gap-1.5 mt-2">
                                                    {sprint.tasks.map((task: string, tIdx: number) => (
                                                        <Badge key={tIdx} variant="secondary" className="text-[10px] px-2 py-0.5 font-medium">{task}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar details */}
                <div className="space-y-6">
                    {/* Roles Card */}
                    <Card className="shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base font-semibold">Recommended Roles</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {roadmap.recommended_roles?.map((role: string, idx: number) => (
                                    <Badge key={idx} variant="outline" className="border-primary/20 text-primary bg-primary/5">{role}</Badge>
                                )) || <span className="text-sm text-muted-foreground">None</span>}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Risks Card */}
                    <Card className="shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base font-semibold">Risks & Mitigations</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {roadmap.risks?.map((risk: string, idx: number) => (
                                    <li key={idx} className="flex gap-2.5 items-start text-xs text-foreground/80 bg-red-500/5 p-2.5 rounded border border-red-500/10">
                                        <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                        <span>{risk}</span>
                                    </li>
                                )) || <span className="text-sm text-muted-foreground">No risks identified.</span>}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}