import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
function Signup() {
  const [data, setData] = useState({
    email: "",
    appPass: "",
    password: "",
  });
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
    // Clear validation error when user starts typing
    if (validationErrors[e.target.name]) {
      setValidationErrors({
        ...validationErrors,
        [e.target.name]: "",
      });
    }
  }

  function validateForm() {
    const errors = {};

    if (!data.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      errors.email = "Email is invalid";
    }

    if (!data.appPass) {
      errors.appPass = "App password is required";
    } else if (data.appPass.length < 6) {
      errors.appPass = "App password must be at least 6 characters";
    }

    if (!data.password) {
      errors.password = "Password is required";
    }

    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const resdata = await res.json();
        console.log(resdata.message);
        alert("User Registered Successfully!");
        navigate("/login");
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Registration failed");
        setError(true);
      }
    } catch (error) {
      console.log(error);
      setError(true);
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="auth-container">
        <div className="auth-card">
          <div className="brand-section">
            <div className="brand-logo">₹</div>
          </div>

          <div className="auth-header">
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">
              Join us to start tracking your finances
            </p>
          </div>

          {error && (
            <div className="error-message">
              Registration failed. Please try again.
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={data.email}
                onChange={handleChange}
                className={`form-input ${
                  validationErrors.email ? "error" : ""
                }`}
                placeholder="Enter your email"
                required
              />
              {validationErrors.email && (
                <div className="validation-error">{validationErrors.email}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="appPass" className="form-label">
                App Password
              </label>
              <input
                type="text"
                name="appPass"
                id="appPass"
                value={data.appPass}
                onChange={handleChange}
                className={`form-input ${
                  validationErrors.appPass ? "error" : ""
                }`}
                placeholder="Enter your app password"
                required
              />
              {validationErrors.appPass && (
                <div className="validation-error">
                  {validationErrors.appPass}
                </div>
              )}
              <div className="password-requirements">
                <h4>App Password Requirements:</h4>
                <ul>
                  <li>Used for banking integration</li>
                </ul>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Account Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={data.password}
                onChange={handleChange}
                className={`form-input ${
                  validationErrors.password ? "error" : ""
                }`}
                placeholder="Create a secure password"
                required
              />
              {validationErrors.password && (
                <div className="validation-error">
                  {validationErrors.password}
                </div>
              )}
              <div className="password-requirements">
                <h4>Password Requirements:</h4>
                <ul>
                  <li>Mix of letters and numbers recommended</li>
                </ul>
              </div>
            </div>

            <button type="submit" className="submit-button" disabled={loading}>
              {loading && <div className="loading-spinner"></div>}
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="auth-link">
            <Link to="/login">Already have an account? Sign in</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
