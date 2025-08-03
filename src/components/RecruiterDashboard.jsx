import React, { useEffect, useState } from "react";
import axios from "axios";
import ApplicantList from "./ApplicantList"; // ✅ Import applicant list
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // ✅ match backend port






const RecruiterDashboard = () => {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salary: "",
  });

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null); // ✅ For applicant modal

  const token = localStorage.getItem("token");

  const fetchJobs = () => {
    axios
      .get("http://localhost:5000/api/jobs/my", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("❌ Error fetching jobs:", err));
  };

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:5000/api/jobs", job, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        alert("Job posted!");
        setJob({ title: "", company: "", location: "", description: "", salary: "" });
        fetchJobs();
      })
      .catch((err) => {
        alert("Error posting job");
        console.error(err.response?.data || err);
      });
  };


useEffect(() => {
  socket.on("new-application", (data) => {
    // Optionally filter based on recruiter ID or jobId
    alert("📥 " + data.message); // ✅ Simple notification
  });

  return () => {
    socket.off("new-application");
  };
}, []);





//   useEffect(() => {
//   fetchJobs();

//   socket.on("new-application", (data) => {
//     alert(data.message || "📬 New application received!");
//     fetchJobs(); // optional: refresh job list
//   });

//   return () => {
//     socket.off("new-application"); // cleanup
//   };
// }, []);

  return (
    <div style={styles.page}>
      <h2 style={styles.subTitle}>Recruiter Dashboard</h2>

      <button
        style={styles.logout}
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
      >
        Logout
      </button>

      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Post a Job</h3>
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Job Title" value={job.title} onChange={handleChange} style={styles.input} />
          <input name="company" placeholder="Company" value={job.company} onChange={handleChange} style={styles.input} />
          <input name="location" placeholder="Location" value={job.location} onChange={handleChange} style={styles.input} />
          <input name="salary" placeholder="Salary" value={job.salary} onChange={handleChange} style={styles.input} />
          <textarea
            name="description"
            placeholder="Job Description"
            value={job.description}
            onChange={handleChange}
            style={{ ...styles.input, height: "80px" }}
          />
          <button type="submit" style={styles.button}>Create Job</button>
        </form>
      </div>

      <hr style={{ margin: "2rem 0", width: "100%" }} />

      <h3 style={styles.sectionTitle}>My Posted Jobs</h3>
      {jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        jobs.map((j) => (
          <div key={j._id} style={styles.jobCard}>
            <h4>{j.title}</h4>
            <p>{j.company} | {j.location}</p>
            <p>💰 {j.salary}</p>
            <p>{j.description}</p>

            <button
              onClick={() => setSelectedJob(j._id)}
              style={styles.applicantButton}
            >
              📄 View Applicants
            </button>

            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to delete this job?")) {
                  axios
                    .delete(`http://localhost:5000/api/jobs/${j._id}`, {
                      headers: { Authorization: `Bearer ${token}` },
                    })
                    .then(() => {
                      alert("Job deleted!");
                      fetchJobs();
                    })
                    .catch((err) => {
                      alert("Delete failed");
                      console.error(err.response?.data || err);
                    });
                }
              }}
              style={styles.deleteButton}
            >
              🗑️ Delete
            </button>

           {selectedJob === j._id && (
  <ApplicantList jobId={j._id} onClose={() => setSelectedJob(null)} />
)}
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: "#e6f5ff",
    minHeight: "100vh",
    padding: "2rem",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  subTitle: {
    fontSize: "2rem",
    color: "#00aaff",
    fontWeight: "600",
    marginBottom: "1.5rem",
  },
  logout: {
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "2rem",
  },
  card: {
    background: "#fff",
    padding: "2rem",
    maxWidth: "400px",
    margin: "0 auto",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  sectionTitle: {
    marginBottom: "1rem",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "0.5rem 0",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1rem",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px",
    width: "100%",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
  },
  jobCard: {
    background: "#fff",
    margin: "1rem auto",
    padding: "1rem",
    maxWidth: "500px",
    borderRadius: "10px",
    boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
    textAlign: "left",
    position: "relative",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "0.5rem",
    marginRight: "1rem",
  },
  applicantButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
};

export default RecruiterDashboard;
