
import { useState } from "react";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";

function Jobs() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    return (
      job.title.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <section className="features">
      <div className="section-heading">
        <span className="tagline">CAREER OPPORTUNITIES</span>
        <h2>Explore Available Jobs</h2>
        <p>Search jobs by title, company, or skill.</p>
      </div>

      <input
        className="search-input"
        type="search"
        placeholder="Search Java, React, Python..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="job-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <p>No matching jobs found.</p>
        )}
      </div>
    </section>
  );
}

export default Jobs;
