import React, { useState, useEffect } from "react";
import axios from "axios";

const ProfileForm = () => {
    const [profile, setProfile] = useState({
        personalInfo: {
            phone: "",
            address: "",
            bio: "",
        },
        education: [
            {
                school: "",
                degree: "",
                fieldOfStudy: "",
                startYear: "",
                endYear: "",
            },
        ],
        experience: [],
        skills: "",
        portfolio: "",
        resumeUrl: "",
    });

    const token = localStorage.getItem("token");

    // Fetch profile on mount
    useEffect(() => {
        axios
            .get("http://localhost:5000/api/jobseeker/profile", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                setProfile({
                    ...res.data.profile,
                    skills: res.data.profile.skills.join(", "),
                });
            })
            .catch((err) => console.log(err));
    }, []);

    // Save profile
    const handleSubmit = (e) => {
        e.preventDefault();

        const updatedProfile = {
            ...profile,
            skills: profile.skills.split(",").map((s) => s.trim()),
        };

        axios
            .post("http://localhost:5000/api/jobseeker/profile", updatedProfile, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then(() => {
                alert("Profile saved!");
            })
            .catch((err) => {
                alert("Error saving profile");
                console.error(err.response?.data || err);
            });
    };

    // Upload resume
    const handleResumeUpload = () => {
        const formData = new FormData();
        formData.append("resume", profile.resumeFile);

        axios
            .post("http://localhost:5000/api/jobseeker/upload-resume", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            })
            .then((res) => {
                alert("Resume uploaded!");
                setProfile({ ...profile, resumeUrl: res.data.resumeUrl });
            })
            .catch((err) => {
                alert("Upload failed");
                console.error(err.response?.data || err);
            });
    };

    return (
        <div style={styles.page}>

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
                <h2 style={styles.sectionTitle}>Job Seeker Profile</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        placeholder="Phone"
                        value={profile.personalInfo.phone}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                personalInfo: { ...profile.personalInfo, phone: e.target.value },
                            })
                        }
                        style={styles.input}
                    />

                    <input
                        placeholder="Address"
                        value={profile.personalInfo.address}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                personalInfo: { ...profile.personalInfo, address: e.target.value },
                            })
                        }
                        style={styles.input}
                    />

                    <textarea
                        placeholder="Bio"
                        value={profile.personalInfo.bio}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                personalInfo: { ...profile.personalInfo, bio: e.target.value },
                            })
                        }
                        style={{ ...styles.input, height: "80px" }}
                    />

                    <input
                        placeholder="Education - School"
                        value={profile.education[0].school}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                education: [{ ...profile.education[0], school: e.target.value }],
                            })
                        }
                        style={styles.input}
                    />

                    <input
                        placeholder="Skills (comma separated)"
                        value={profile.skills}
                        onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                        style={styles.input}
                    />

                    <input
                        placeholder="Portfolio URL"
                        value={profile.portfolio}
                        onChange={(e) => setProfile({ ...profile, portfolio: e.target.value })}
                        style={styles.input}
                    />

                    <button type="submit" style={styles.button}>
                        Save Profile
                    </button>
                    

                </form>
                <div style={{ textAlign: "right" }}>
                        <a href="/jobs">
                            <button style={{
                                padding: "0.7rem 1rem",
                                marginTop: "1rem",
                                width: "100%",
                                backgroundColor: "#d94f29ff",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                marginBottom: "0.5rem",
                                fontSize: "1rem",
                                cursor: "pointer",
                            }}>
                                View Available Jobs
                            </button>
                        </a>
                    </div>
                    
            </div>


            <hr style={{ margin: "2rem 0", width: "100%" }} />

            <div style={styles.card}>
                <h3 style={styles.sectionTitle}>Upload Resume (PDF only)</h3>
                <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setProfile({ ...profile, resumeFile: e.target.files[0] })}
                    style={styles.input}
                />
                <button type="button" style={styles.button} onClick={handleResumeUpload}>
                    Upload Resume
                </button>

                {profile.resumeUrl && (
                    <p>
                        Resume Uploaded:{" "}
                        <a
                            href={`http://localhost:5000/${profile.resumeUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Resume
                        </a>
                    </p>
                )}
            </div>
            <button
  style={{
    backgroundColor: "#00aaff",       // light blue
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "1rem",
    transition: "background-color 0.3s",
  }}
  onClick={() => window.location.href = "/jobs"}
  onMouseOver={e => e.target.style.backgroundColor = "#0099dd"}
  onMouseOut={e => e.target.style.backgroundColor = "#00aaff"}
>
  Browse & Apply for Jobs
</button>
<button
  style={styles.button}
  onClick={() => window.location.href = "/recommendations"}
>
  See Job Recommendations
</button>

        </div>
        

    );
};

// Same styling as Recruiter Dashboard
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
        marginBottom: "0.5rem",
    },
    sectionTitle: {
        fontSize: "1.5rem",
        color: "#333",
        fontWeight: "600",
        marginBottom: "1.2rem",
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
        margin: "1rem auto",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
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
        marginTop: "1rem",
    },
};

export default ProfileForm;
