
import { Link } from "react-router-dom";
import { Sparkles, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <div style={styles.logoIcon}>
          <Sparkles size={21} />
        </div>
        GIGNOVA <span style={{ color: "#a78bfa" }}>AI</span>
      </Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/dashboard" style={styles.link}>Workspace</Link>
        <Link to="/chatbot" style={styles.link}>AI Assistant</Link>
      </div>

      <div style={styles.actions}>
        <Link to="/login" style={styles.login}>Login</Link>
        <Link to="/signup">
          <button className="primary-btn">Get Started ↗</button>
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "76px",
    padding: "0 6%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #ffffff0d",
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "#080b14eF",
    backdropFilter: "blur(20px)"
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    fontWeight: 800,
    fontSize: "20px"
  },
  logoIcon: {
    background: "linear-gradient(135deg,#8b5cf6,#4f46e5)",
    padding: "9px",
    borderRadius: "11px",
    display: "flex"
  },
  links: {
    display: "flex",
    gap: "30px"
  },
  link: {
    color: "#94a3b8",
    fontSize: "14px"
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  login: {
    color: "#cbd5e1",
    fontSize: "14px"
  }
};
