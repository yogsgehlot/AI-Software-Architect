"use client";

import { downloadFile } from "@/services/download.service";
import { ENDPOINTS } from "@/lib/endpoints";

export function useDownloads(projectId: number) {
    function downloadZip() {
        downloadFile(ENDPOINTS.DOWNLOADS.ZIP(projectId), "project.zip");
    }

    function downloadPdf() {
        downloadFile(ENDPOINTS.DOWNLOADS.REPORT(projectId), "report.pdf");
    }

    function downloadDocx() {
        downloadFile(`/projects/${projectId}/docx`, "report.docx");
    }

    function downloadMarkdown() {
        downloadFile(`/projects/${projectId}/markdown`, "report.md");
    }

    function downloadJson() {
        downloadFile(`/projects/${projectId}/json`, "blueprint.json");
    }

    return {
        downloadZip,
        downloadPdf,
        downloadDocx,
        downloadMarkdown,
        downloadJson
    };

}