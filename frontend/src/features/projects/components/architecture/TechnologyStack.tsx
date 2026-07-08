import { Badge } from "@/components/ui/badge";

export default function TechnologyStack({ technologies, }: { technologies: string[]; }) {
    return (
        <div className="flex flex-wrap gap-2">
            {technologies?.map((tech) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
        </div>
    );
}