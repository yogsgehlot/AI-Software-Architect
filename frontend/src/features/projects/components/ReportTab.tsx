"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadFile } from "@/services/download.service";
import { ENDPOINTS } from "@/lib/endpoints";

export default function ReportTab({ project }: { project: any }) {
    if (!project.report) {
        return (
            <Card>
                <CardContent className="p-6 text-muted-foreground text-center">
                    No report available.
                </CardContent>
            </Card>
        );
    }

    const handleDownload = async () => {
        try {
            const url = ENDPOINTS.DOWNLOADS.REPORT(project.id);
            const filename = `${project.name.replace(/\s+/g, "_")}_Report.md`;
            await downloadFile(url, filename);
        } catch (err) {
            console.error("Failed to download report", err);
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border border-indigo-500/20 bg-gradient-to-br from-background via-background to-indigo-50/5 shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600">
                            <FileText className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-xl font-bold tracking-tight">System Specification Report</CardTitle>
                            <CardDescription>Comprehensive system architecture document in Markdown</CardDescription>
                        </div>
                    </div>
                    <Button variant="outline" onClick={handleDownload} className="flex items-center gap-1.5 text-xs">
                        <Download className="h-4 w-4" /> Download MD
                    </Button>
                </CardHeader>
            </Card>

            <Card className="shadow-sm">
                <CardContent className="p-6 prose prose-slate max-w-none dark:prose-invert">
                    <ReactMarkdown>{project.report}</ReactMarkdown>
                </CardContent>
            </Card>
        </div>
    );
}