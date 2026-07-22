import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Table, GitCompare, HelpCircle } from "lucide-react";

export default function DatabaseTab({ project }: { project: any }) {
    const dbDesign = project.database_design || project.database;

    if (!dbDesign) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No database design available.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-8">
            {/* Database Overview Card */}
            <Card className="border border-emerald-500/20 bg-gradient-to-br from-background via-background to-emerald-50/5 shadow-md">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-xl font-bold tracking-tight">Database Architecture</CardTitle>
                            <CardDescription>Logical layout and design strategy</CardDescription>
                        </div>
                        <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1">
                            {dbDesign.database_type || "Relational"}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Caching Strategy</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {dbDesign.caching_strategy?.map((item: string, i: number) => (
                                <Badge key={i} variant="outline" className="border-emerald-500/30 text-emerald-600 bg-emerald-500/5">{item}</Badge>
                            )) || <span className="text-sm text-muted-foreground">Not specified</span>}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Partitioning Strategy</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {dbDesign.partitioning_strategy?.map((item: string, i: number) => (
                                <Badge key={i} variant="outline" className="border-blue-500/30 text-blue-600 bg-blue-500/5">{item}</Badge>
                            )) || <span className="text-sm text-muted-foreground">Not specified</span>}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Tables & Schema Details */}
            <div className="grid gap-6 md:grid-cols-3">
                {/* Tables List */}
                <Card className="md:col-span-2 shadow-sm">
                    <CardHeader className="flex flex-row items-center gap-3 pb-3">
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
                            <Table className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg font-semibold">Schema Tables</CardTitle>
                            <CardDescription>Tables designed for the system model</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {dbDesign.tables?.map((table: string, i: number) => (
                                <div key={i} className="flex flex-col gap-1 p-3.5 rounded-lg border bg-secondary/20 hover:bg-secondary/40 transition-colors">
                                    <div className="font-mono text-sm font-semibold text-primary">{table.split("(")[0].trim()}</div>
                                    {table.includes("(") && (
                                        <div className="text-xs font-mono text-muted-foreground">{table.slice(table.indexOf("("))}</div>
                                    )}
                                </div>
                            )) || <p className="text-sm text-muted-foreground">No tables generated.</p>}
                        </div>
                    </CardContent>
                </Card>

                {/* Relationships and Indices */}
                <div className="space-y-6">
                    {/* Relationships Card */}
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row items-center gap-3 pb-3">
                            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-600">
                                <GitCompare className="h-5 w-5" />
                            </div>
                            <CardTitle className="text-base font-semibold">Relationships</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {dbDesign.relationships?.map((rel: string, i: number) => (
                                    <li key={i} className="text-xs text-foreground/80 bg-secondary/35 p-2 rounded-md border border-secondary/50 font-mono">
                                        {rel}
                                    </li>
                                )) || <span className="text-xs text-muted-foreground">No explicit relationships.</span>}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Indexes Card */}
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row items-center gap-3 pb-3">
                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600">
                                <Database className="h-5 w-5" />
                            </div>
                            <CardTitle className="text-base font-semibold">Optimized Indexes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {dbDesign.indexes?.map((idx: string, i: number) => (
                                    <li key={i} className="text-xs text-foreground/80 bg-secondary/35 p-2 rounded-md border border-secondary/50 font-mono">
                                        {idx}
                                    </li>
                                )) || <span className="text-xs text-muted-foreground">No custom indexes defined.</span>}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}