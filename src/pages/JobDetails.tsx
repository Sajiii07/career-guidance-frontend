
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { apiFetch } from "../services/api";

function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const [loggedIn, setLoggedIn] = useState(false);

  const job = jobs.find((item) => item.id === Number(id));

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await apiFetch("/api/users/me");

        if (active) {
          setLoggedIn(response.ok);
        }
      } catch {
        if (active) {
          setLoggedIn(false);
        }
      }
    };

    void checkSession();

    return () => {
      active = false;
    };
  }, []);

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

  let applyButton;

  if (!loggedIn) {
    applyButton = (
      <Link to="/login" className="primary-button">
        Login to Continue
      </Link>
    );
  } else if (job.applicationUrl) {
    applyButton = (
      <a
        href={job.applicationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="primary-button"
      >
        Apply Now
      </a>
    );
  } else {
    applyButton = (
      <p>
        Online application link is not available for this job yet.
        Please contact the company for application details.
      </p>
    );
  }

  return (
    <section className="features">
      <div className="section-heading">
        <span className="tagline">JOB DETAILS</span>
        <h2>{job.title}</h2>
        <p>
          {job.company} · {job.location}
        </p>
      </div>

      <div className="job-details-card">
        <span className="job-type">{job.type}</span>

        <h2>{job.title}</h2>
        <h3>{job.company}</h3>

        <div className="job-info">
          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary}
          </p>

          <p>
            <strong>Job Type:</strong> {job.type}
          </p>
        </div>

        <h3>Job Description</h3>
        <p>{job.description}</p>

        <h3>Required Skills</h3>

        <div className="job-skills">
          {job.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

        {applyButton}
      </div>

      <Link to="/jobs" className="back-link">
        ← Back to All Jobs
      </Link>
    </section>
  );
}

export default JobDetails;
