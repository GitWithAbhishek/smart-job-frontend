import React, { useEffect, useState } from "react";
import axios from "axios";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleApply = async (jobId) => {
  try {
    const profileRes = await axios.get("http://localhost:5000/api/jobseeker/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const resumeUrl = profileRes.data.profile.resumeUrl;

    await axios.post(
      `http://localhost:5000/api/applications/apply/${jobId}`,
      { resumeUrl }, // ✅ include resume URL here
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("✅ Applied successfully!");
  } catch (err) {
    alert(err.response?.data?.message || "❌ Application failed");
    console.error(err);
  }
};


  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ color: "#e84b16ff", fontSize: "2rem", marginBottom: "1.5rem" }}>
        Available Jobs
      </h2>

      {jobs.map((job) => (
        <div
          key={job._id}
          style={{
            backgroundColor: "#fff",
            padding: "1.5rem",
            marginBottom: "1.5rem",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "0.5rem", color: "#333" }}>{job.title}</h3>
          <p style={{ margin: "0.2rem 0" }}>
            <strong>Company:</strong> {job.company}
          </p>
          <p style={{ margin: "0.2rem 0" }}>
            <strong>Location:</strong> {job.location}
          </p>
          <p style={{ margin: "0.5rem 0", color: "#555" }}>{job.description}</p>

          {user?.role === "job_seeker" && (
            <button
              onClick={() => handleApply(job._id)}
              style={{
                backgroundColor: "#ff6200ff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "8px 16px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#fc1414ff")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#ffd000ff")}
            >
              Apply
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default JobList;
