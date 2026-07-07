import { Folder, MessageSquare, ClipboardList, FileText, } from "lucide-react";
import StatsCard from "./StatsCard";
export default function StatsGrid() {
    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatsCard title="Projects" value="12" icon={Folder} />
            <StatsCard title="Conversations" value="48" icon={MessageSquare} />
            <StatsCard title="Jobs" value="5" icon={ClipboardList} />
            <StatsCard title="Reports" value="19" icon={FileText} />
        </div>
    );
}