import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, ArrowRight, CornerDownRight } from "lucide-react";

export default function APITab({ project }: { project: any }) {
    const apiDesign = project.api_design || project.api_contracts;

    if (!apiDesign || !apiDesign.endpoints) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No API contract design available.
                </CardContent>
            </Card>
        );
    }

    const getMethodBadge = (method: string) => {
        const m = method.toUpperCase();
        switch (m) {
            case "GET":
                return <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white font-mono">{m}</Badge>;
            case "POST":
                return <Badge className="bg-blue-500 hover:bg-blue-600 text-white font-mono">{m}</Badge>;
            case "PUT":
                return <Badge className="bg-amber-500 hover:bg-amber-600 text-white font-mono">{m}</Badge>;
            case "DELETE":
                return <Badge className="bg-red-500 hover:bg-red-600 text-white font-mono">{m}</Badge>;
            default:
                return <Badge className="bg-zinc-500 hover:bg-zinc-600 text-white font-mono">{m}</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border border-blue-500/20 bg-gradient-to-br from-background via-background to-blue-50/5 shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600">
                            <Globe className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-xl font-bold tracking-tight">API Interface Specifications</CardTitle>
                            <CardDescription>Generated interface definitions and communication endpoints</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="space-y-4">
                {apiDesign.endpoints.map((endpoint: any, index: number) => (
                    <Card key={index} className="overflow-hidden hover:border-muted-foreground/30 transition-colors">
                        <CardHeader className="bg-secondary/15 py-4 border-b">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    {getMethodBadge(endpoint.method)}
                                    <span className="font-mono text-sm font-semibold tracking-tight">{endpoint.endpoint}</span>
                                </div>
                                <Badge variant="secondary" className="font-medium text-xs">
                                    {endpoint.service_name}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-5 space-y-4 text-sm">
                            <div>
                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Purpose</span>
                                <p className="mt-1 text-foreground/80 leading-relaxed">{endpoint.purpose}</p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-muted/50">
                                <div>
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Request Fields</span>
                                    <ul className="mt-1.5 space-y-1">
                                        {endpoint.request_fields && endpoint.request_fields.length > 0 ? (
                                            endpoint.request_fields.map((field: string, fIdx: number) => (
                                                <li key={fIdx} className="flex items-center gap-1.5 text-xs text-foreground/80 font-mono bg-secondary/30 px-2 py-1 rounded">
                                                    <CornerDownRight className="h-3.5 w-3.5 text-muted-foreground" />
                                                    {field}
                                                </li>
                                            ))
                                        ) : (
                                            <li className="text-xs text-muted-foreground italic">No request payload required</li>
                                        )}
                                    </ul>
                                </div>
                                <div>
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Response Fields</span>
                                    <ul className="mt-1.5 space-y-1">
                                        {endpoint.response_fields && endpoint.response_fields.length > 0 ? (
                                            endpoint.response_fields.map((field: string, rIdx: number) => (
                                                <li key={rIdx} className="flex items-center gap-1.5 text-xs text-foreground/80 font-mono bg-secondary/30 px-2 py-1 rounded">
                                                    <ArrowRight className="h-3.5 w-3.5 text-emerald-500" />
                                                    {field}
                                                </li>
                                            ))
                                        ) : (
                                            <li className="text-xs text-muted-foreground italic">Void or status-only response</li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}