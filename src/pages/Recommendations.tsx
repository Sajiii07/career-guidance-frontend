import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jobs } from "../data/jobs";
import { API_URL } from "../services/api";

interface CareerProfile {
  name: string;
  education: string;
  skills: string[];
  interests: string;
  careerGoal: string;
}

function Recommendations() {
  const [profile, setProfile] = useState<CareerProfile | null>(null);
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("Loading recommendations...");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/users/me`, {
          credentials: "include",
        });

        if (!response.ok) {
          await navigate("/login");
          return;
        }

        const user = await response.json();
        setEmail(user.email);

        const savedProfile = localStorage.getItem(
          `careerProfile_${user.email}`
        );

        if (!savedProfile) {
          setMessage("Please create your career profile first.");
          return;
        }

        const userProfile: CareerProfile = JSON.parse(savedProfile);

        setProfile(userProfile);
        setSkills(userProfile.skills.join(", "));
        setInterest(userProfile.interests);
        setMessage("");
      } catch {
        setMessage("Unable to load your career profile.");
      } finally {
        setLoading(false);
      }
    };

    void loadProfile();
  }, [navigate]);

  const userSkills = new Set(
    skills
      .split(",")
      .map((skill) => skill.trim().toLowerCase())
      .filter(Boolean)
  );

  const recommendedJobs = jobs
    .map((job) => {
      const matchedSkills = job.skills.filter((skill) =>
        userSkills.has(skill.toLowerCase())
      );

      const skillScore =
        job.skills.length > 0
          ? matchedSkills.length / job.skills.length
          : 0;

      const interestMatches =
        interest.trim() !== "" &&
        `${job.title} ${job.description} ${job.skills.join(" ")}`
          .toLowerCase()
          .includes(interest.trim().toLowerCase());

      const interestScore = interestMatches ? 1 : 0;

      const matchPercentage = Math.round(
        skillScore * 70 + interestScore * 30
      );

      return {
        ...job,
        matchedSkills,
        interestMatches,
        matchPercentage,
      };
    })
    .filter(
      (job) =>
        job.matchedSkills.length > 0 || job.interestMatches
    )
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  const handleSavePreferences = () => {
    if (!profile || !email) {
      setMessage("Please create your profile first.");
      return;
    }

    const updatedProfile: CareerProfile = {
      ...profile,
      skills: skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      interests: interest,
    };

    localStorage.setItem(
      `careerProfile_${email}`,
      JSON.stringify(updatedProfile)
    );

    setProfile(updatedProfile);
    setMessage("Career preferences saved successfully!");
  };

  if (loading) {
    return <p>Loading recommendations...</p>;
  }

  if (!profile) {
    return (
      <section className="features">
        <h2>Career Recommendations</h2>
        <p>{message}</p>
        <Link to="/profile" className="primary-button">
          Create Profile
        </Link>
      </section>
    );
  }

  return (
    <section className="features">
      <div className="section-heading">
        <h2>Career Recommendations</h2>
        <p>
          Find suitable jobs based on your technical skills
          and career interests.
        </p>
        <p>Logged in as: {email}</p>
      </div>

      <div className="career-form">
        <label htmlFor="skills">Technical Skills</label>

        <textarea
          id="skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="Example: Java, React, MySQL"
          rows={4}
        />

        <label htmlFor="interest">Career Interest</label>

        <select
          id="interest"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
        >
          <option value="">Select Career Interest</option>
          <option value="Web Development">Web Development</option>
          <option value="Frontend Development">Frontend Development</option>
          <option value="Backend Development">Backend Development</option>
          <option value="Full Stack Development">Full Stack Development</option>
          <option value="Data Science">Data Science</option>
          <option value="Data Analyst">Data Analyst</option>
          <option value="Java Development">Java Development</option>
          <option value="Python Development">Python Development</option>
        </select>

        <button
          type="button"
          className="primary-button"
          onClick={handleSavePreferences}
        >
          Save Preferences
        </button>

        {message && <output>{message}</output>}
      </div>

      <div className="section-heading">
        <h2>Recommended Jobs</h2>
        <p>Jobs ranked according to your skills and interests.</p>
      </div>

      {recommendedJobs.length > 0 ? (
        <div className="job-grid">
          {recommendedJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Salary:</strong> {job.salary}</p>

              <p className="match-percentage">
                {job.matchPercentage}% Match
              </p>

              <p>
                <strong>Matching Skills:</strong>{" "}
                {job.matchedSkills.length > 0
                  ? job.matchedSkills.join(", ")
                  : "None"}
              </p>

              <p>
                <strong>Career Interest:</strong>{" "}
                {job.interestMatches ? "Matched" : "Not matched"}
              </p>

              <Link
                to={`/jobs/${job.id}`}
                className="primary-button"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="job-details-card">
          <h3>No Matching Jobs Found</h3>
          <p>
            Enter your skills or choose a career interest
            to discover suitable jobs.
          </p>
          <Link to="/profile" className="primary-button">
            Update Profile
          </Link>
        </div>
      )}
    </section>
  );
}

export default Recommendations;