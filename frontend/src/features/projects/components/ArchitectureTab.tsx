import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, ShieldAlert, Cpu, Network } from "lucide-react";

export default function ArchitectureTab({ project }: { project: any }) {
    const arch = project.architecture_design || project.architecture;
    
    if (!arch) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No architecture design available.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-8">
            {/* Style & Core Highlight */}
            <Card className="border border-primary/20 bg-gradient-to-br from-background via-background to-primary/5 shadow-md">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl font-bold tracking-tight">System Architecture Style</CardTitle>
                        <Badge className="bg-primary hover:bg-primary/95 text-primary-foreground font-semibold px-3 py-1">
                            {arch.architecture_style}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                        This system is designed using a <strong>{arch.architecture_style}</strong> architectural pattern to optimize scalability, resilience, and maintainability. Below are the key services, protocols, and technology choices mapped out for this pattern.
                    </p>
                </CardContent>
            </Card>

            {/* Grid of Key Infrastructure Decisions */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Services list */}
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 animate-pulse">
                            <Cpu className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-semibold">Core Services</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {arch.services?.map((service: string, i: number) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-foreground/80 bg-secondary/35 p-2.5 rounded-md border border-secondary/50">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Databases */}
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                            <Database className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-semibold">Data Storage</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {arch.databases?.map((db: string, i: number) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-foreground/80 bg-secondary/35 p-2.5 rounded-md border border-secondary/50">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    {db}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Communication and Caching */}
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                            <Network className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-semibold">Communication & Brokers</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Patterns</span>
                            <div className="flex flex-wrap gap-2 mt-1.5">
                                {arch.communication_patterns?.map((pattern: string, i: number) => (
                                    <Badge key={i} variant="outline" className="border-purple-500/30 text-purple-500 bg-purple-500/5">{pattern}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Message Brokers</span>
                            <div className="flex flex-wrap gap-2 mt-1.5">
                                {arch.message_brokers?.map((broker: string, i: number) => (
                                    <Badge key={i} variant="outline" className="border-indigo-500/30 text-indigo-500 bg-indigo-500/5">{broker}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Scalability and Security */}
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                        <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                            <ShieldAlert className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-semibold">Scaling & Security</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Scalability Strategy</span>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {arch.scalability_strategy?.map((strat: string, i: number) => (
                                    <Badge key={i} variant="outline" className="border-rose-500/30 text-rose-500 bg-rose-500/5">{strat}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Security Considerations</span>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {arch.security_considerations?.map((sec: string, i: number) => (
                                    <Badge key={i} variant="outline" className="border-orange-500/30 text-orange-500 bg-orange-500/5">{sec}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}