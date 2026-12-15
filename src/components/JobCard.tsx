
import { Link } from "react-router-dom";
import type { Job } from "../types/Job";

interface JobCardProps {
  readonly job: Job;
}

function JobCard({ job }: JobCardProps) {
  return (
    <div className="job-card">
      <span className="job-type">{job.type}</span>

      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>📍 {job.location}</p>

      <h4>{job.salary}</h4>

      <div className="job-skills">
        {job.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <p>{job.description}</p>

      <Link to={`/jobs/${job.id}`} className="primary-button">
        View Details →
      </Link>
    </div>
  );
}

export default JobCard;
