import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Compass, CheckSquare, Clock } from "lucide-react";

export default function EngineeringTab({ project }: { project: any }) {
    const plan = project.engineering_plan;

    if (!plan) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No engineering plan available.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-8">
            <Card className="border border-violet-500/20 bg-gradient-to-br from-background via-background to-violet-50/5 shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-violet-500/10 text-violet-600">
                            <Compass className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-xl font-bold tracking-tight">Engineering Backlog & Sprint Plan</CardTitle>
                            <CardDescription>Agile Epic Breakdown, stories, and task estimations</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">System Epics</h3>
                
                {plan.epics?.map((epic: any, idx: number) => (
                    <Card key={idx} className="border-l-4 border-l-violet-500 hover:shadow-md transition-shadow">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base font-bold text-violet-600">{epic.name}</CardTitle>
                            <CardDescription>Contains {epic.stories?.length || 0} user stories</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {epic.stories?.map((story: any, sIdx: number) => (
                                <div key={sIdx} className="p-4 rounded-lg bg-secondary/25 border space-y-3">
                                    <div>
                                        <h4 className="font-semibold text-sm">{story.title}</h4>
                                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{story.description}</p>
                                    </div>
                                    {story.tasks && story.tasks.length > 0 && (
                                        <div className="pt-2.5 border-t border-muted/50 space-y-2">
                                            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Implementation Checklist</span>
                                            <div className="grid gap-2 sm:grid-cols-2">
                                                {story.tasks.map((task: any, tIdx: number) => (
                                                    <div key={tIdx} className="flex items-center justify-between gap-3 text-xs bg-background/50 border rounded px-2.5 py-1.5 font-mono">
                                                        <span className="flex items-center gap-1.5 truncate">
                                                            <CheckSquare className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                                                            <span className="truncate">{task.title}</span>
                                                        </span>
                                                        <Badge variant="outline" className="text-[10px] flex gap-1 items-center bg-violet-500/5 text-violet-600 shrink-0">
                                                            <Clock className="h-3 w-3" />
                                                            {task.estimated_hours}h
                                                        </Badge>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}