import { FolderOpen } from "lucide-react";

export default function EmptyProjects() {
    return (
        <div className="flex flex-col items-center justify-center py-24">
            <FolderOpen className="mb-4 h-16 w-16 text-muted-foreground" />
            <h2 className="text-2xl font-bold">No Projects</h2>
            <p className="text-muted-foreground">
                Generate your first software architecture.
            </p>
        </div>
    )
}