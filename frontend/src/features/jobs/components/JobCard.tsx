import { Card, CardContent } from "@/components/ui/card";
import JobStatusBadge from "./JobStatusBadge";
export default function JobCard({ job }: { job: any }) {
    return (
        <Card>
            <CardContent className="space-y-3 p-6">
                <div className="flex justify-between">
                    <h3>Project #{job.project_id}</h3>
                    <JobStatusBadge status={job.status} />
                </div>
                <p>{job.current_step}</p>
                <div>{job.progress}%</div>

            </CardContent>
        </Card>
    )
}