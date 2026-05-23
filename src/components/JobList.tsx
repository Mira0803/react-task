import type { Job } from "../data/jobs";
import JobCard from "./JobCard";
import { FaFolderOpen } from "react-icons/fa";

interface JobListProps {
    jobs: Job[];
}

export default function JobList({ jobs }: JobListProps) {
    if (!jobs || jobs.length === 0) {
        return (
            <div className="empty-state">
                <FaFolderOpen size={40} />
                <h2 className="empty-state-title">No jobs available at the moment.</h2>
                <p className="empty-state-sub">
                    Check back soon — new listings are added regularly.
                </p>
            </div>
        );
    }

    return (
        <div className="job-grid">
        {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
        ))}
        </div>
    );
}