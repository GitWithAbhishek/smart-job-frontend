// src/components/ApplicantList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const ApplicantList = ({ jobId, onClose }) => {
  const [applicants, setApplicants] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/applications/applicants/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setApplicants(res.data))
      .catch((err) => console.error("Error fetching applicants:", err));
  }, [jobId]);

  return (
    <div style={styles.popup}>
      <h3>Applicants</h3>
      <button onClick={onClose} style={styles.closeBtn}>✖ Close</button>

      {applicants.length === 0 ? (
        <p>No applicants yet.</p>
      ) : (
        applicants.map((app) => (
          <div key={app._id} style={styles.applicantCard}>
            <p><strong>Name:</strong> {app.applicant?.name || "N/A"}</p>
            <p><strong>Email:</strong> {app.applicant?.email || "N/A"}</p>
            
            {app.resumeUrl ? (
              <p>
                <a
                  href={`http://localhost:5000/${app.resumeUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.resumeLink}
                >
                  📄 View Resume
                </a>
              </p>
            ) : (
              <p style={{ color: "gray" }}>No resume uploaded</p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  popup: {
    background: "#ffffff",
    padding: "1.5rem",
    border: "2px solid #00aaff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    margin: "2rem auto",
    fontFamily: "Segoe UI, sans-serif",
  },
  applicantCard: {
    padding: "0.8rem",
    borderBottom: "1px solid #ddd",
    marginBottom: "1rem",
  },
  resumeLink: {
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "bold",
  },
  closeBtn: {
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "6px",
    float: "right",
  },
};

export default ApplicantList;
