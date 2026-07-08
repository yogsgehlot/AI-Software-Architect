import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingProjects() {
    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {
                Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-60" />)
            }
        </div>
    )
}