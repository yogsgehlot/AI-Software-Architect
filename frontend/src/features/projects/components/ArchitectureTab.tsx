import ArchitectureOverview from "./architecture/ArchitectureOverview";
import TechnologyStack from "./architecture/TechnologyStack";
import ServiceCards from "./architecture/ServiceCards";

export default function ArchitectureTab({ project, }: { project: any; }) {
    return (
        <div className="space-y-6">
            <ArchitectureOverview architecture={project.architecture} />
            <TechnologyStack technologies={project.architecture?.technology_stack ?? []} />
            <ServiceCards services={project.architecture?.services ?? []} />
        </div>
    );
}