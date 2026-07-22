"use client";

import { downloadFile } from "@/services/download.service";
import { getProject } from "@/services/project.service";
import { ENDPOINTS } from "@/lib/endpoints";

export function useDownloads(projectId: number) {
    function downloadZip() {
        downloadFile(ENDPOINTS.DOWNLOADS.ZIP(projectId), "project.zip");
    }

    function downloadPdf() {
        downloadFile(ENDPOINTS.DOWNLOADS.PDF(projectId), "report.pdf");
    }

    function downloadDocx() {
        downloadFile(ENDPOINTS.DOWNLOADS.DOCX(projectId), "report.docx");
    }

    function downloadMarkdown() {
        downloadFile(ENDPOINTS.DOWNLOADS.REPORT(projectId), "report.md");
    }

    async function downloadJson() {
        try {
            const project = await getProject(projectId);
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(project, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `${project?.name || "project"}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        } catch (e) {
            console.error("Failed to download project JSON", e);
        }
    }

    return {
        downloadZip,
        downloadPdf,
        downloadDocx,
        downloadMarkdown,
        downloadJson
    };
}