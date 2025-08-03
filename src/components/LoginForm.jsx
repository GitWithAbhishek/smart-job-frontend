import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        axios
            .post("http://localhost:5000/api/auth/login", { email, password })
            .then((res) => {
                const { token, user } = res.data;
                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(user));

                alert("Login successful!");

                // Redirect based on role
if (user.role === "recruiter") {
  window.location.href = "/recruiter";
} else if (user.role === "job_seeker") {
  window.location.href = "/jobseeker";
}

            })
            .catch((err) => {
                alert("Login failed");
                console.error(err.response?.data || err);
            });
    };

    return (
        <div style={styles.page}>

            <div style={styles.card}>
                <h2 style={styles.heading}>Login</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        style={styles.input}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        style={styles.input}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                <p style={{ marginTop: "1rem" }}>
                    Don’t have an account? <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    page: {
        backgroundColor: "#e6f5ff",
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: "2.5rem",
        color: "#00aaff",
        fontWeight: "bold",
        marginBottom: "2rem",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
        background: "#fff",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        width: "300px",
        textAlign: "center",
    },
    heading: {
        marginBottom: "1.5rem",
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
        border: "none",
        padding: "10px",
        width: "100%",
        borderRadius: "6px",
        fontSize: "1rem",
        cursor: "pointer",
    },
};

export default LoginForm;
