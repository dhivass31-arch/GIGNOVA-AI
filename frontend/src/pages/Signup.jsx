
import { Link } from "react-router-dom";
import { Sparkles, User, Mail, Lock, ArrowRight } from "lucide-react";

export default function Signup() {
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

        <h1>Create your account</h1>
        <p style={styles.subtitle}>
          Build your freelance future with AI intelligence.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Signup backend will be connected next!");
        }}>
          <label style={styles.label}>Full Name</label>
          <div style={styles.inputBox}>
            <User size={17} color="#64748b" />
            <input
              type="text"
              placeholder="Your full name"
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Email Address</label>
          <div style={styles.inputBox}>
            <Mail size={17} color="#64748b" />
            <input
              type="email"
              placeholder="you@example.com"
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Password</label>
          <div style={styles.inputBox}>
            <Lock size={17} color="#64748b" />
            <input
              type="password"
              placeholder="Create a password"
              minLength={8}
              required
              style={styles.input}
            />
          </div>

          <button className="primary-btn" style={styles.button}>
            Create Account <ArrowRight size={17} />
          </button>
        </form>

        <p style={styles.bottom}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>Sign In</Link>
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
    padding: "25px"
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: 800,
    fontSize: "22px",
    marginBottom: "35px"
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    background: "#111522",
    border: "1px solid #ffffff12",
    borderRadius: "24px",
    padding: "35px"
  },
  icon: {
    background: "#8b5cf620",
    padding: "14px",
    borderRadius: "15px",
    display: "inline-flex",
    marginBottom: "25px"
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    marginTop: "12px",
    marginBottom: "25px"
  },
  label: {
    display: "block",
    color: "#cbd5e1",
    fontSize: "12px",
    marginBottom: "10px",
    marginTop: "18px"
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    background: "#080b14",
    border: "1px solid #292d42",
    borderRadius: "12px"
  },
  input: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    fontSize: "13px"
  },
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    marginTop: "30px"
  },
  bottom: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "12px",
    marginTop: "25px"
  },
  link: {
    color: "#a78bfa",
    fontWeight: 600
  },
  footer: {
    color: "#475569",
    fontSize: "10px",
    marginTop: "35px"
  }
};
