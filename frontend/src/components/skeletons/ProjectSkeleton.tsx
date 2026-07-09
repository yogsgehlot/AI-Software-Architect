import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-80" />
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
        </div>
    )
}