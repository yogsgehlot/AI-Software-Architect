"use client";

import DownloadButton from "./DownloadButton";
import { useDownloads } from "../hooks/useDownloads";
interface Props {
    projectId: number;
}

export default function DownloadGrid({ projectId }: Props) {
    const { downloadZip, downloadPdf, downloadDocx, downloadMarkdown, downloadJson } = useDownloads(projectId);
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <DownloadButton title="Download ZIP" onClick={downloadZip} />
            <DownloadButton title="Download PDF" onClick={downloadPdf} />
            <DownloadButton title="Download DOCX" onClick={downloadDocx} />
            <DownloadButton title="Download Markdown" onClick={downloadMarkdown} />
            <DownloadButton title="Download JSON" onClick={downloadJson} />
        </div>
    )
}