import DownloadGrid from "@/features/downloads/components/DownloadGrid";

export default function DownloadsTab({ project }: { project: any }) {
    return (
        <DownloadGrid projectId={project.id} />
    )
}