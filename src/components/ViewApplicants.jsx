import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewApplicants = ({ jobId }) => {
  const [applicants, setApplicants] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/applications/applicants/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setApplicants(res.data))
      .catch((err) => {
        console.error("Error fetching applicants:", err);
        alert("Failed to load applicants");
      });
  }, [jobId]);

  return (
    <div style={{ marginTop: "2rem" }}>
      <h4>📋 Applicants for this Job</h4>
      {applicants.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <ul>
          {applicants.map((app) => (
            <li key={app._id} style={{ marginBottom: "1rem", borderBottom: "1px solid #ccc", padding: "0.5rem 0" }}>
              <strong>{app.jobSeeker?.name}</strong> ({app.jobSeeker?.email})<br />
              Resume:{" "}
              <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer">
                View
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ViewApplicants;
