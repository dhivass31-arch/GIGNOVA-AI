import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Zap,
  BrainCircuit,
  Loader2,
} from "lucide-react";

const API_BASE_URL = "https://gignova-ai.onrender.com";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Invalid email or password."
        );
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      // Clear previously stored authentication data
      localStorage.removeItem("gignova_token");
      localStorage.removeItem("gignova_user");

      sessionStorage.removeItem("gignova_token");
      sessionStorage.removeItem("gignova_user");

      // Remember Me determines where authentication data is stored
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("gignova_token", data.token);

      if (data.user) {
        storage.setItem(
          "gignova_user",
          JSON.stringify(data.user)
        );
      }

      // Navigate after successful login
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.backgroundGlow} />
      <div style={styles.gridBackground} />

      <Link to="/" style={styles.logo}>
        <div style={styles.logoIcon}>
          <Sparkles size={24} color="#c4b5fd" />
        </div>

        <span>
          GIGNOVA <span style={{ color: "#a78bfa" }}>AI</span>
        </span>
      </Link>

      <div style={styles.main}>
        <div style={styles.leftPanel}>
          <div style={styles.badge}>
            <Zap size={14} color="#c4b5fd" />
            <span>AI-POWERED FREELANCE INTELLIGENCE</span>
          </div>

          <h1 style={styles.heading}>
            Welcome back to
            <br />
            <span style={styles.gradientText}>the future.</span>
          </h1>

          <p style={styles.description}>
            Your intelligent workspace for smarter freelancing,
            powerful insights, and better opportunities.
          </p>

          <div style={styles.featureList}>
            <div style={styles.feature}>
              <div style={styles.featureIcon}>
                <BrainCircuit size={20} color="#c4b5fd" />
              </div>

              <div>
                <strong>AI Intelligence</strong>
                <p>Work smarter with AI-powered tools.</p>
              </div>
            </div>

            <div style={styles.feature}>
              <div style={styles.featureIcon}>
                <ShieldCheck size={20} color="#a78bfa" />
              </div>

              <div>
                <strong>Secure Workspace</strong>
                <p>Your freelance journey, all in one place.</p>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.iconBox}>
              <Lock size={23} color="#c4b5fd" />
            </div>

            <div style={styles.secureBadge}>
              <ShieldCheck size={13} color="#34d399" />
              <span>SECURE ACCESS</span>
            </div>
          </div>

          <h2 style={styles.title}>Welcome back</h2>

          <p style={styles.subtitle}>
            Sign in to continue to your GIGNOVA AI account.
          </p>

          {error && (
            <div style={styles.error}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label style={styles.label}>Email Address</label>

            <div style={styles.inputBox}>
              <Mail size={18} color="#64748b" />

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={254}
                disabled={loading}
                style={styles.input}
              />
            </div>

            <div style={styles.passwordHeader}>
              <label style={styles.label}>Password</label>

              <Link
                to="/forgot-password"
                style={styles.forgotLink}
              >
                Forgot password?
              </Link>
            </div>

            <div style={styles.inputBox}>
              <Lock size={18} color="#64748b" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                maxLength={128}
                disabled={loading}
                style={styles.input}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={18} color="#94a3b8" />
                ) : (
                  <Eye size={18} color="#94a3b8" />
                )}
              </button>
            </div>

            <label style={styles.remember}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
                style={styles.checkbox}
                disabled={loading}
              />

              <span>Remember me</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="primary-btn"
              style={{
                ...styles.button,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={18} />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div style={styles.divider}>
            <span>OR</span>
          </div>

          <p style={styles.bottom}>
            Don't have an account?{" "}
            <Link to="/signup" style={styles.signupLink}>
              Create Account
            </Link>
          </p>

          <div style={styles.securityNote}>
            <ShieldCheck size={14} color="#64748b" />
            <span>Protected workspace · GIGNOVA AI</span>
          </div>
        </div>
      </div>

      <footer style={styles.footer}>
        © 2026 GIGNOVA AI · Freelance Intelligence
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#080b14",
    color: "#f8fafc",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "35px 20px",
    position: "relative",
    overflow: "hidden",
  },

  backgroundGlow: {
    position: "absolute",
    width: "600px",
    height: "600px",
    background: "radial-gradient(circle, #7c3aed18 0%, transparent 70%)",
    top: "-180px",
    right: "-150px",
    pointerEvents: "none",
  },

  gridBackground: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(#ffffff04 1px, transparent 1px), linear-gradient(90deg, #ffffff04 1px, transparent 1px)",
    backgroundSize: "45px 45px",
    pointerEvents: "none",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: 800,
    fontSize: "23px",
    textDecoration: "none",
    color: "#ffffff",
    marginBottom: "50px",
    zIndex: 1,
  },

  logoIcon: {
    width: "43px",
    height: "43px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #8b5cf620, #6366f120)",
    border: "1px solid #a78bfa30",
  },

  main: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "70px",
    width: "100%",
    maxWidth: "1100px",
    flexWrap: "wrap",
    zIndex: 1,
  },

  leftPanel: {
    flex: "1 1 350px",
    maxWidth: "450px",
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "9px 13px",
    borderRadius: "30px",
    background: "#8b5cf615",
    border: "1px solid #8b5cf630",
    color: "#c4b5fd",
    fontSize: "10px",
    letterSpacing: "1px",
    fontWeight: 700,
    marginBottom: "28px",
  },

  heading: {
    fontSize: "clamp(35px, 5vw, 55px)",
    fontWeight: 850,
    lineHeight: 1.15,
    letterSpacing: "-2px",
    margin: "0 0 20px",
  },

  gradientText: {
    background: "linear-gradient(90deg, #a78bfa, #818cf8, #c084fc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  description: {
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: 1.8,
    maxWidth: "390px",
    marginBottom: "35px",
  },

  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  feature: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  featureIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "13px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#8b5cf615",
    border: "1px solid #8b5cf625",
  },

  card: {
    width: "100%",
    maxWidth: "440px",
    boxSizing: "border-box",
    background: "linear-gradient(145deg, #111522, #0d111c)",
    border: "1px solid #ffffff12",
    borderRadius: "25px",
    padding: "35px",
    boxShadow: "0 25px 80px #00000040",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "16px",
    background: "#8b5cf620",
    border: "1px solid #a78bfa25",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  secureBadge: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#34d399",
    fontSize: "9px",
    fontWeight: 800,
    letterSpacing: "1px",
  },

  title: {
    fontSize: "28px",
    fontWeight: 800,
    margin: "0 0 10px",
    letterSpacing: "-0.5px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.7,
    marginBottom: "30px",
  },

  label: {
    display: "block",
    color: "#cbd5e1",
    fontSize: "12px",
    fontWeight: 600,
    marginBottom: "10px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "15px",
    background: "#080b14",
    border: "1px solid #292d42",
    borderRadius: "12px",
    transition: "border-color 0.2s",
  },

  input: {
    width: "100%",
    minWidth: 0,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#ffffff",
    fontSize: "13px",
  },

  passwordHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "22px",
  },

  forgotLink: {
    color: "#a78bfa",
    fontSize: "11px",
    fontWeight: 600,
    textDecoration: "none",
    marginBottom: "10px",
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: "0",
    display: "flex",
    alignItems: "center",
  },

  remember: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    marginTop: "20px",
    color: "#94a3b8",
    fontSize: "12px",
    cursor: "pointer",
  },

  checkbox: {
    accentColor: "#8b5cf6",
    width: "14px",
    height: "14px",
    cursor: "pointer",
  },

  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    marginTop: "25px",
    padding: "15px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 700,
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    margin: "25px 0",
    color: "#475569",
    fontSize: "10px",
  },

  bottom: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "12px",
    margin: "0",
  },

  signupLink: {
    color: "#a78bfa",
    fontWeight: 700,
    textDecoration: "none",
  },

  securityNote: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    color: "#64748b",
    fontSize: "10px",
    marginTop: "25px",
  },

  error: {
    color: "#fca5a5",
    background: "#7f1d1d30",
    border: "1px solid #ef444440",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "12px",
    marginBottom: "18px",
  },

  footer: {
    color: "#475569",
    fontSize: "10px",
    marginTop: "45px",
    zIndex: 1,
  },
};