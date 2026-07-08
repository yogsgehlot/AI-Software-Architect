import { Badge } from "@/components/ui/badge";

export default function JobStatusBadge({ status }: { status: string }) {
    return (
        <Badge>{status}</Badge>
    )
}