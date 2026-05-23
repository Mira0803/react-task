import { useState } from "react";
import type { Job } from "../data/jobs";
import { FaMapMarkerAlt, FaMoneyBillWave, FaClock } from "react-icons/fa";

interface JobCardProps {
    job: Job;
}

const badgeClass: Record<string, string> = {
    "Full-time": "job-card-badge-full-time",
    "Part-time": "job-card-badge-part-time",
    Contract: "job-card-badge-contract",
};

export default function JobCard({ job }: JobCardProps) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="job-card">
        {/* Header */}
        <div className="job-card-header">
            <div>
                <h3 className="job-card-title">{job.title}</h3>
                <p className="job-card-company">{job.company}</p>
            </div>
            <span className={`job-card-badge ${badgeClass[job.type] ?? ""}`}>
                {job.type}
            </span>
        </div>

        {/* Meta */}
        <div className="job-card-meta">
            <span className="job-card-meta-item">
                <FaMapMarkerAlt />
                {job.location}
            </span>

            <span className="job-card-meta-item">
                <FaMoneyBillWave />
                {job.salary}/mo
            </span>

            <span className="job-card-meta-item">
                <FaClock size={14} />
                {job.experience}
            </span>
        </div>

        {/* Collapsible details */}
        {showDetails && (
            <div className="job-card-details">{job.description}</div>
        )}

        {/* Footer */}
        <div className="job-card-footer">
            <button
                onClick={() => setShowDetails((v) => !v)}
                className={`btn-toggle ${showDetails ? "btn-toggle-active" : ""}`}
            >
                {showDetails ? "Hide Details" : "Show Details"}
            </button>
            <button className="btn-apply">Apply Now →</button>
        </div>
        </div>
    );
}