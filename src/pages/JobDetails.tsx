
import { Link, useParams } from "react-router-dom";
import { jobs } from "../data/jobs";

function JobDetails() {
  const { id } = useParams<{ id: string }>();

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <section className="features">
        <h2>Job Not Found</h2>
        <p>The requested job could not be found.</p>
        <Link to="/jobs" className="primary-button">
          Back to Jobs
        </Link>
      </section>
    );
  }

  return (
    <section className="features">
      <div className="section-heading">
        <span className="tagline">JOB DETAILS</span>
        <h2>{job.title}</h2>
        <p>{job.company} · {job.location}</p>
      </div>

      <div className="job-details-card">
        <span className="job-type">{job.type}</span>

        <h2>{job.title}</h2>
        <h3>{job.company}</h3>

        <div className="job-info">
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Job Type:</strong> {job.type}</p>
        </div>

        <h3>Job Description</h3>
        <p>{job.description}</p>

        <h3>Required Skills</h3>
        <div className="job-skills">
          {job.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

        <Link to="/login" className="primary-button">
          Login to Continue
        </Link>
      </div>

      <Link to="/jobs" className="back-link">
        ← Back to All Jobs
      </Link>
    </section>
  );
}

export default JobDetails;
