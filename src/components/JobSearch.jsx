import React, { useEffect, useState } from "react";
import axios from "axios";

const JobSearch = () => {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    company: "",
  });

  const fetchJobs = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await axios.get(`http://localhost:5000/api/jobs?${query}`);
      setJobs(res.data);
    } catch (err) {
      console.error("❌ Error fetching jobs:", err);
    }
  };

  useEffect(() => {
    fetchJobs(); // Initial load
  }, []);

  const handleInputChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div style={styles.page}>

      <h1 style={styles.sectionTitle}>🔍 Search Jobs</h1>
      <form onSubmit={handleSearch} style={styles.searchForm}>
        <input
          name="keyword"
          placeholder="Keyword (e.g., React)"
          value={filters.keyword}
          onChange={handleInputChange}
          style={styles.input}
        />
        <input
          name="location"
          placeholder="Location"
          value={filters.location}
          onChange={handleInputChange}
          style={styles.input}
        />
        <input
          name="company"
          placeholder="Company"
          value={filters.company}
          onChange={handleInputChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Search
        </button>
      </form>

      <h3 style={styles.sectionTitle}>📋 Job Results</h3>
      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} style={styles.jobCard}>
            <h4 style={{ marginBottom: "5px" }}>{job.title}</h4>
            <p style={{ margin: "0" }}>
              {job.company} | {job.location}
            </p>
            <p style={{ margin: "5px 0" }}>{job.description}</p>
            <p style={{ fontWeight: "bold" }}>💰 {job.salary}</p>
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
  title: {
    fontSize: "2.5rem",
    color: "#00aaff",
    fontWeight: "bold",
    marginBottom: "1.5rem",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: "600",
    margin: "1rem 0",
  },
  searchForm: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "1.5rem",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "1rem",
    width: "200px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  jobCard: {
    background: "#fff", // WHITE CARDS
    padding: "1rem",
    margin: "1rem auto",
    maxWidth: "600px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "left",
  },
};

export default JobSearch;
