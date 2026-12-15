import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface CareerProfile {
  name: string;
  education: string;
  skills: string[];
  interests: string;
  careerGoal: string;
}

function Dashboard() {
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<CareerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/users/me",
          {
            credentials: "include",
          }
        );

        if (!response.ok) {
          await navigate("/login");
          return;
        }

        const data = await response.json();
        setEmail(data.email);

        const savedProfile = localStorage.getItem(
          `careerProfile_${data.email}`
        );

        if (savedProfile) {
          setProfile(JSON.parse(savedProfile) as CareerProfile);
        } else {
          setProfile(null);
        }
      } catch {
        await navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    void checkSession();
  }, [navigate]);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <section className="features">
      <div className="section-heading">
        <h2>My Dashboard</h2>
        <p>Track your career profile and explore job opportunities.</p>

        {email && <p>Logged in as: {email}</p>}
      </div>

      {profile ? (
        <div className="job-details-card">
          <h2>Welcome, {profile.name}!</h2>

          <p>
            <strong>Education:</strong> {profile.education}
          </p>

          <p>
            <strong>Career Interests:</strong> {profile.interests}
          </p>

          <p>
            <strong>Career Goal:</strong> {profile.careerGoal}
          </p>

          <h3>My Skills</h3>

          <div className="job-skills">
            {profile.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <Link to="/profile" className="primary-button">
            Edit Profile
          </Link>
        </div>
      ) : (
        <div className="job-details-card">
          <h2>Welcome to CareerAI!</h2>
          <p>Create your career profile to get started.</p>

          <Link to="/profile" className="primary-button">
            Create Profile
          </Link>
        </div>
      )}

      <div className="feature-grid">
        <div className="feature-card">
          <h3>My Profile</h3>
          <p>Manage your education and technical skills.</p>
          <Link to="/profile">View Profile</Link>
        </div>

        <div className="feature-card">
          <h3>Explore Jobs</h3>
          <p>Browse available job opportunities.</p>
          <Link to="/jobs">Find Jobs</Link>
        </div>

        <div className="feature-card">
          <h3>Recommendations</h3>
          <p>Discover jobs matching your skills.</p>
          <Link to="/recommendations">
            View Recommendations
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;