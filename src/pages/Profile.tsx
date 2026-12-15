import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../services/api";

interface CareerProfile {
  name: string;
  education: string;
  skills: string[];
  interests: string;
  careerGoal: string;
}

function Profile() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [careerGoal, setCareerGoal] = useState("");
  const [message, setMessage] = useState("Loading profile...");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/users/me`, {
          credentials: "include",
        });

        if (!response.ok) {
          setMessage("Please log in first.");
          return;
        }

        const user = await response.json();
        setEmail(user.email);

        const savedProfile = localStorage.getItem(
          `careerProfile_${user.email}`
        );

        if (savedProfile) {
          const profile: CareerProfile = JSON.parse(savedProfile);

          setName(profile.name);
          setEducation(profile.education);
          setSkills(profile.skills.join(", "));
          setInterests(profile.interests);
          setCareerGoal(profile.careerGoal);
        }

        setMessage("");
      } catch {
        setMessage("Unable to load profile.");
      }
    };

    void loadProfile();
  }, []);

  const handleSubmit: React.ComponentProps<"form">["onSubmit"] = (
    event
  ) => {
    event.preventDefault();

    if (!email) {
      setMessage("Please log in first.");
      return;
    }

    const profile: CareerProfile = {
      name,
      education,
      skills: skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      interests,
      careerGoal,
    };

    localStorage.setItem(
      `careerProfile_${email}`,
      JSON.stringify(profile)
    );

    setMessage("Your career profile has been saved successfully!");
  };

  if (!email) {
    return (
      <section className="auth-section">
        <output>{message}</output>
      </section>
    );
  }

  return (
    <section className="auth-section">
      <div className="section-heading">
        <h2>Create Your Career Profile</h2>
        <p>
          Tell us about your education, skills and career ambitions.
        </p>
      </div>

      <form className="career-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your full name"
          required
        />

        <label htmlFor="education">Education</label>
        <select
          id="education"
          value={education}
          onChange={(event) => setEducation(event.target.value)}
          required
        >
          <option value="">Select Education</option>
          <option value="Diploma">Diploma</option>
          <option value="Undergraduate">Undergraduate</option>
          <option value="Graduate">Graduate</option>
          <option value="Postgraduate">Postgraduate</option>
        </select>

        <label htmlFor="skills">Technical Skills</label>
        <textarea
          id="skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="Example: Java, Python, React, MySQL"
          rows={3}
          required
        />

        <label htmlFor="interests">Career Interest</label>
        <select
          id="interests"
          value={interests}
          onChange={(event) => setInterests(event.target.value)}
          required
        >
          <option value="">Select Career Interest</option>
          <option value="Software Development">Software Development</option>
          <option value="Web Development">Web Development</option>
          <option value="Frontend Development">Frontend Development</option>
          <option value="Backend Development">Backend Development</option>
          <option value="Full Stack Development">Full Stack Development</option>
          <option value="Data Science">Data Science</option>
          <option value="Data Analytics">Data Analytics</option>
          <option value="Artificial Intelligence">Artificial Intelligence</option>
          <option value="Machine Learning">Machine Learning</option>
          <option value="Cybersecurity">Cybersecurity</option>
          <option value="Cloud Computing">Cloud Computing</option>
          <option value="Mobile App Development">Mobile App Development</option>
          <option value="UI/UX Design">UI/UX Design</option>
        </select>

        <label htmlFor="careerGoal">Career Goal</label>
        <textarea
          id="careerGoal"
          value={careerGoal}
          onChange={(event) => setCareerGoal(event.target.value)}
          placeholder="Example: I want to become a professional full-stack developer."
          rows={4}
          required
        />

        <button type="submit" className="primary-button">
          Save Profile
        </button>

        {message && <output>{message}</output>}

        <p>
          <Link to="/dashboard">Go to Dashboard</Link>
        </p>
      </form>
    </section>
  );
}

export default Profile;