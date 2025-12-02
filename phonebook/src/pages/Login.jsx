"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const resdata = await res.json();

      if (res.ok) {
        localStorage.setItem("token", resdata.token);
        alert(resdata.message);
        navigate("/profile");
      } else {
        alert(resdata.message);
        setError(true);
      }
    } catch (error) {
      console.log(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="auth-container">
        <div className="auth-card">
          <div className="brand-section">
            <div className="brand-logo">⚡</div>
          </div>

          <div className="auth-header">
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">
              Sign in to access your financial dashboard
            </p>
          </div>

          {error && (
            <div className="error-message">
              Login failed. Please check your credentials and try again.
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label"></label>
              <input
                type="email"
                name="email"
                id="email"
                value={data.email}
                onChange={handleChange}
                className={`form-input ${error ? "error" : ""}`}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label"></label>
              <input
                type="password"
                name="password"
                id="password"
                value={data.password}
                onChange={handleChange}
                className={`form-input ${error ? "error" : ""}`}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="submit-button" disabled={loading}>
              {loading && <div className="loading-spinner"></div>}
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="auth-link">
            <Link to="/signup">New here? Create an account</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
