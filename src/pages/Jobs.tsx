
import { Link } from "react-router-dom";
import { jobs } from "../data/jobs";

function Jobs() {
  return (
    <section className="features">
      <div className="section-heading">
        <span className="tagline">EXPLORE OPPORTUNITIES</span>
        <h2>Available Jobs</h2>
        <p>Find opportunities that match your skills and interests.</p>
      </div>

      <div className="job-grid">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <span className="job-type">{job.type}</span>

            <h3>{job.title}</h3>
            <p>{job.company}</p>

            <div className="job-info">
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
            </div>

            <div className="job-skills">
              {job.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <Link
              to={`/jobs/${job.id}`}
              className="primary-button"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Jobs;
