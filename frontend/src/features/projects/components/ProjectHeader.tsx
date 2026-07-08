import { Badge } from "@/components/ui/badge";

interface Props {
    name: string;
    status: string;
}

export default function ProjectHeader({ name, status, }: Props) {
    return (
        <div className="space-y-3">
            <h1 className="text-4xl font-bold">{name}</h1>
            <Badge>{status}</Badge>
        </div>
    );
}