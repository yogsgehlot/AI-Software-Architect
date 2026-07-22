"use client";

import { useEffect, useState } from "react";
import { Folder, MessageSquare, ClipboardList, FileText } from "lucide-react";
import StatsCard from "./StatsCard";
import { getProjectStats } from "@/services/project.service";

export default function StatsGrid() {
    const [stats, setStats] = useState({ projects: 0, conversations: 0, jobs: 0, reports: 0 });

    useEffect(() => {
        getProjectStats()
            .then((data) => {
                if (data.success || data.projects !== undefined) {
                    setStats({
                        projects: data.projects ?? 0,
                        conversations: data.conversations ?? 0,
                        jobs: data.jobs ?? 0,
                        reports: data.reports ?? 0
                    });
                }
            })
            .catch((err) => console.error("Failed to load dashboard stats", err));
    }, []);

    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatsCard title="Projects" value={stats.projects.toString()} icon={Folder} />
            <StatsCard title="Conversations" value={stats.conversations.toString()} icon={MessageSquare} />
            <StatsCard title="Jobs" value={stats.jobs.toString()} icon={ClipboardList} />
            <StatsCard title="Reports" value={stats.reports.toString()} icon={FileText} />
        </div>
    );
}