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
        downloadFile(ENDPOINTS.DOWNLOADS.DOCX(projectId), "report.docx");
    }

    return {
        downloadZip,
        downloadPdf,
        downloadDocx
    };

}