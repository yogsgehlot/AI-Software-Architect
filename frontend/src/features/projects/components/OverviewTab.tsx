import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Cpu, Database, Server, Settings } from "lucide-react";

export default function OverviewTab({ project }: { project: any }) {
    const arch = project.architecture_design || project.architecture || {};
    
    // Gather all technology stack indicators
    const techStack = [
        arch.architecture_style,
        ...(arch.databases || []),
        ...(arch.message_brokers || []),
        ...(arch.caching_strategy || []),
        ...(arch.deployment_targets || [])
    ].filter(Boolean);

    return (
        <div className="space-y-6">
            {/* Core Requirement */}
            <Card className="shadow-sm">
                <CardHeader className="pb-3 flex flex-row items-center gap-2.5">
                    <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-md">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                        <CardTitle className="text-lg font-bold">Original Requirement</CardTitle>
                        <CardDescription>The business and system inputs specified for generation</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line bg-secondary/20 p-4 rounded-md border border-secondary/40">
                        {project.requirement}
                    </p>
                </CardContent>
            </Card>

            {/* Architecture Metadata Details */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Tech Stack Badges */}
                <Card className="shadow-sm">
                    <CardHeader className="pb-3 flex flex-row items-center gap-2.5">
                        <div className="p-2 bg-purple-500/10 text-purple-500 rounded-md">
                            <Settings className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg font-bold">Tech Stack Badges</CardTitle>
                            <CardDescription>Key technologies and patterns identified</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {techStack.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No technology identifiers mapped.</p>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {techStack.map((tech, idx) => (
                                    <Badge key={idx} variant="secondary" className="px-3 py-1 text-xs bg-indigo-500/10 hover:bg-indigo-500/15 text-indigo-600 border border-indigo-500/20 font-medium">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Modules & Services Overview */}
                <Card className="shadow-sm">
                    <CardHeader className="pb-3 flex flex-row items-center gap-2.5">
                        <div className="p-2 bg-blue-500/10 text-blue-500 rounded-md">
                            <Cpu className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg font-bold">System Modules</CardTitle>
                            <CardDescription>Core functional modules comprising the architecture</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {arch.services && arch.services.length > 0 ? (
                            <div className="flex flex-col gap-2">
                                {arch.services.map((service: string, idx: number) => (
                                    <div key={idx} className="flex items-center gap-2 text-sm text-foreground/80 bg-secondary/30 px-3 py-2 rounded-md border border-secondary/50">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <span>{service}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No system modules listed.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}