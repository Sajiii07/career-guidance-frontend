
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import FeatureCard from "../components/FeatureCard";
import JobCard from "../components/JobCard";
import { jobs } from "../data/jobs";
import { testBackend } from "../services/api";

function Home() {
  const [backendMessage, setBackendMessage] = useState("Checking backend...");

  useEffect(() => {
    testBackend()
      .then((message) => setBackendMessage(message))
      .catch(() => setBackendMessage("Backend connection failed."));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="tagline">AI-POWERED CAREER GUIDANCE</span>
          <h1>
            Discover Your Future.{" "}
            <span>Build Your Career.</span>
          </h1>
          <p>
            Find career opportunities that match your skills,
            interests, and goals with AI-powered recommendations.
          </p>
          <Link to="/jobs" className="primary-button">
            Explore Jobs →
          </Link>
        </div>

        <div className="hero-card">
          <div className="card-icon">✦</div>
          <h2>Your Future Starts Here</h2>
          <p>Discover opportunities based on your unique skills.</p>
          <h3>Java Development</h3>
          <p>95% skill match</p>
          <h3>Web Development</h3>
          <p>88% skill match</p>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span className="tagline">OUR FEATURES</span>
          <h2>Build a Better Career Path</h2>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon="🤖"
            title="AI Recommendations"
            description="Find suitable jobs based on your skills."
          />
          <FeatureCard
            icon="🎯"
            title="Skill Matching"
            description="Discover how your skills match job requirements."
          />
          <FeatureCard
            icon="🚀"
            title="Career Growth"
            description="Explore opportunities to develop your career."
          />
        </div>
      </section>

      <section className="features">
        <div className="section-heading">
          <span className="tagline">POPULAR JOBS</span>
          <h2>Explore Opportunities</h2>
        </div>

        <div className="job-grid">
          {jobs.slice(0, 3).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <Link to="/jobs" className="primary-button">
          View All Jobs →
        </Link>
      </section>

      <section className="features">
        <div className="section-heading">
          <span className="tagline">BACKEND CONNECTION</span>
          <h2>{backendMessage}</h2>
        </div>
      </section>
    </>
  );
}

export default Home;
