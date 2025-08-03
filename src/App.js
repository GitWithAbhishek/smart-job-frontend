import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import JobRecommendations from "./components/JobRecommendations";


// Components
import ProfileForm from "./components/ProfileForm";
import RecruiterDashboard from "./components/RecruiterDashboard";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import JobSearch from "./components/JobSearch";
import JobList from "./components/JobList";

import "./App.css"; // Custom styling (optional)

function App() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Router>
      <div className="App">
        <h1
          style={{
            fontSize: "3rem",
            color: "#00aaff",
            textAlign: "center",
            fontWeight: "bold",
            margin: "1rem 0",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          }}
        >
          Smart Job Portal
        </h1>

        <Routes>
          {/* 🌐 Public Routes */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/search" element={<JobSearch />} />

          {/* 🔐 Protected Recruiter Route */}
          <Route
            path="/recruiter"
            element={
              token && user?.role === "recruiter" ? (
                <RecruiterDashboard />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* 🔐 Protected Job Seeker Routes */}
          <Route
            path="/jobseeker"
            element={
              token && user?.role === "job_seeker" ? (
                <ProfileForm />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/jobs"
            element={
              token && user?.role === "job_seeker" ? (
                <JobList />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* 🚫 Fallback */}
          <Route path="*" element={<Navigate to="/login" />} />

          <Route
  path="/recommendations"
  element={
    token && user?.role === "job_seeker" ? (
      <JobRecommendations />
    ) : (
      <Navigate to="/login" />
    )
  }
/>

        </Routes>
        
        
      </div>
    </Router>
    
  );
}



export default App;
