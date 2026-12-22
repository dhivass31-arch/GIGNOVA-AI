import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  User,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";

const API_BASE_URL = "https://gignova-ai.onrender.com";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Signup failed. Please try again."
        );
      }

      if (data.token) {
        localStorage.setItem("gignova_token", data.token);
      }

      if (data.user) {
        localStorage.setItem("gignova_user", JSON.stringify(data.user));
      }

      setSuccess(data.message || "Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the server. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <Link to="/" style={styles.logo}>
        <Sparkles color="#a78bfa" size={25} />
        GIGNOVA <span style={{ color: "#a78bfa" }}>AI</span>
      </Link>

      <div style={styles.card}>
        <div style={styles.icon}>
          <Sparkles size={25} color="#c4b5fd" />
        </div>

        <h1 style={{ color: "#ffffff", margin: 0 }}>
          Create your account
        </h1>

        <p style={styles.subtitle}>
          Build your freelance future with AI intelligence.
        </p>

        {error && <div style={styles.error}>{error}</div>}

        {success && <div style={styles.success}>{success}</div>}

        <form onSubmit={handleSignup}>
          <label style={styles.label}>Full Name</label>

          <div style={styles.inputBox}>
            <User size={17} color="#64748b" />

            <input
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={100}
              style={styles.input}
              disabled={loading}
            />
          </div>

          <label style={styles.label}>Email Address</label>

          <div style={styles.inputBox}>
            <Mail size={17} color="#64748b" />

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={254}
              style={styles.input}
              disabled={loading}
            />
          </div>

          <label style={styles.label}>Password</label>

          <div style={styles.inputBox}>
            <Lock size={17} color="#64748b" />

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              maxLength={128}
              required
              style={styles.input}
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="primary-btn"
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={17} />
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>

        <p style={styles.bottom}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Sign In
          </Link>
        </p>
      </div>

      <p style={styles.footer}>
        © 2026 GIGNOVA AI · Freelance Intelligence
      </p>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "25px",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: 800,
    fontSize: "22px",
    marginBottom: "35px",
  },

  card: {
    width: "100%",
    maxWidth: "430px",
    background: "#111522",
    border: "1px solid #ffffff12",
    borderRadius: "24px",
    padding: "35px",
    boxSizing: "border-box",
  },

  icon: {
    background: "#8b5cf620",
    padding: "14px",
    borderRadius: "15px",
    display: "inline-flex",
    marginBottom: "25px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    marginTop: "12px",
    marginBottom: "25px",
  },

  label: {
    display: "block",
    color: "#cbd5e1",
    fontSize: "12px",
    marginBottom: "10px",
    marginTop: "18px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    background: "#080b14",
    border: "1px solid #292d42",
    borderRadius: "12px",
  },

  input: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    fontSize: "13px",
  },

  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    marginTop: "30px",
  },

  error: {
    color: "#fca5a5",
    background: "#7f1d1d30",
    border: "1px solid #ef444440",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "12px",
    marginBottom: "15px",
  },

  success: {
    color: "#86efac",
    background: "#14532d30",
    border: "1px solid #22c55e40",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "12px",
    marginBottom: "15px",
  },

  bottom: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "12px",
    marginTop: "25px",
  },

  link: {
    color: "#a78bfa",
    fontWeight: 600,
  },

  footer: {
    color: "#475569",
    fontSize: "10px",
    marginTop: "35px",
  },
};