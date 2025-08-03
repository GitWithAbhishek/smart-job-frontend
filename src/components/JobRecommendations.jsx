import React, { useEffect, useState } from "react";
import axios from "axios";

const JobRecommendations = () => {
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobseeker/recommendations", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRecommendedJobs(res.data))
      .catch((err) => {
        console.error("Failed to fetch recommendations", err);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔍 Recommended Jobs</h2>
      {recommendedJobs.length === 0 ? (
        <p>No recommendations found based on your profile.</p>
      ) : (
        recommendedJobs.map((job) => (
          <div key={job._id} style={styles.card}>
            <h3>{job.title}</h3>
            <p>{job.company} | {job.location}</p>
            <p>{job.description}</p>
          </div>
        ))
      )}
      <button style={styles.button} onClick={() => window.location.href = "/jobseeker"}>
        Back to Profile
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: "center",
  },
  heading: {
    fontSize: "2rem",
    color: "#007bff",
    marginBottom: "1rem",
  },
  card: {
    background: "#fff",
    padding: "1rem",
    marginBottom: "1rem",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    textAlign: "left",
  },
  button: {
    marginTop: "2rem",
    backgroundColor: "#00aaff",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default JobRecommendations;
