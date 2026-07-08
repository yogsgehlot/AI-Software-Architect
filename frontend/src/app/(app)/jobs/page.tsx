"use client";

import { useJobs } from "@/features/jobs/hooks/useJobs";
import JobList from "@/features/jobs/components/JobList";

export default function JobsPage() {
    const { jobs, loading } = useJobs();
    if (loading) {
        return <>Loading...</>
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Generation Jobs</h1>
            <JobList jobs={jobs} />
        </div>
    )
}