import JobCard from "./JobCard";

export default function JobList({ jobs }: { jobs: any[] }) {
    return (
        <div className="space-y-4">
            {
                jobs.map(job => <JobCard key={job.id} job={job} />)
            }
        </div>
    )
}