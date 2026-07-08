import DownloadButton from "./DownloadButton";

export default function DownloadGrid({ projectId, }: { projectId: number; }) {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <DownloadButton title="Download ZIP" onClick={() => { }} />
            <DownloadButton title="Download PDF" onClick={() => { }} />
            <DownloadButton title="Download DOCX" onClick={() => { }} />
            <DownloadButton title="Download Markdown" onClick={() => { }} />
        </div>
    );
}