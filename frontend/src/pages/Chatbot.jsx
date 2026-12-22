import Sidebar from "../components/Sidebar";
import AIAssistant from "../components/AIAssistant";
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  MessageSquare,
  Zap,
} from "lucide-react";

export default function Chatbot() {
  return (
    <div style={styles.layout}>
      <Sidebar />

      <main style={styles.main}>
        {/* TOP HEADER */}
        <header style={styles.header}>
          <div style={styles.headerContent}>
            <div style={styles.eyebrow}>
              <Sparkles size={14} />
              GIGNOVA INTELLIGENCE CORE
            </div>

            <h1 style={styles.title}>
              AI <span style={styles.titleAccent}>Assistant</span>
            </h1>

            <p style={styles.subtitle}>
              Your intelligent freelancing companion for smarter decisions,
              productivity, and professional growth.
            </p>
          </div>

          <div style={styles.status}>
            <span style={styles.statusDot} />
            <div>
              <div style={styles.statusTitle}>AI Workspace</div>
              <div style={styles.statusSubtitle}>Ready to assist</div>
            </div>
          </div>
        </header>

        {/* FEATURE STRIP */}
        <section style={styles.featureStrip}>
          <Feature
            icon={MessageSquare}
            title="Smart Conversations"
            description="AI-powered assistance"
          />

          <Feature
            icon={Cpu}
            title="Intelligent Core"
            description="Context-aware responses"
          />

          <Feature
            icon={Zap}
            title="Fast Assistance"
            description="Boost productivity"
          />

          <Feature
            icon={ShieldCheck}
            title="Secure Workspace"
            description="Built for professionals"
          />
        </section>

        {/* CHAT WORKSPACE */}
        <section style={styles.workspace}>
          <div style={styles.workspaceHeader}>
            <div style={styles.workspaceTitleGroup}>
              <div style={styles.botIcon}>
                <Sparkles size={19} color="#c4b5fd" />
              </div>

              <div>
                <h2 style={styles.workspaceTitle}>GIGNOVA AI Chat</h2>
                <p style={styles.workspaceSubtitle}>
                  Ask questions, explore ideas, and get assistance
                </p>
              </div>
            </div>

            <div style={styles.liveStatus}>
              <span style={styles.liveDot} />
              AI Connected
            </div>
          </div>

          <div style={styles.chatArea}>
            <AIAssistant />
          </div>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <ShieldCheck size={13} />
          <span>
            GIGNOVA AI may make mistakes. Verify important information before
            making decisions.
          </span>
        </footer>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, title, description }) {
  return (
    <div style={styles.featureCard}>
      <div style={styles.featureIcon}>
        <Icon size={18} color="#a78bfa" />
      </div>

      <div style={{ minWidth: 0 }}>
        <h3 style={styles.featureTitle}>{title}</h3>
        <p style={styles.featureDescription}>{description}</p>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background:
      "radial-gradient(ellipse at top right, #17102d 0%, #080b14 45%)",
    color: "#f8fafc",
  },

  main: {
    flex: 1,
    minWidth: 0,
    padding: "clamp(18px, 4vw, 35px)",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "24px",
    flexWrap: "wrap",
    marginBottom: "28px",
  },

  headerContent: {
    minWidth: 0,
    flex: "1 1 350px",
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#a78bfa",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "2px",
    marginBottom: "14px",
  },

  title: {
    fontSize: "clamp(30px, 4vw, 43px)",
    fontWeight: 850,
    letterSpacing: "-1.5px",
    margin: 0,
    lineHeight: 1.2,
  },

  titleAccent: {
    background: "linear-gradient(90deg, #a78bfa, #818cf8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.8,
    marginTop: "12px",
    maxWidth: "600px",
  },

  status: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "linear-gradient(145deg, #111827, #0c1220)",
    border: "1px solid #26354d",
    padding: "13px 18px",
    borderRadius: "14px",
  },

  statusDot: {
    width: "9px",
    height: "9px",
    background: "#34d399",
    borderRadius: "50%",
    boxShadow: "0 0 12px #34d39970",
  },

  statusTitle: {
    color: "#e2e8f0",
    fontSize: "12px",
    fontWeight: 800,
  },

  statusSubtitle: {
    color: "#64748b",
    fontSize: "10px",
    marginTop: "4px",
  },

  featureStrip: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
    gap: "13px",
    marginBottom: "25px",
  },

  featureCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "linear-gradient(145deg, #111827, #0c1220)",
    border: "1px solid #1e293b",
    borderRadius: "14px",
    padding: "16px",
    minWidth: 0,
  },

  featureIcon: {
    width: "38px",
    height: "38px",
    flexShrink: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#7c3aed18",
    border: "1px solid #7c3aed25",
    borderRadius: "11px",
  },

  featureTitle: {
    color: "#e2e8f0",
    fontSize: "12px",
    fontWeight: 800,
    margin: 0,
  },

  featureDescription: {
    color: "#64748b",
    fontSize: "10px",
    margin: "5px 0 0",
  },

  workspace: {
    maxWidth: "1100px",
    margin: "0 auto",
    background: "linear-gradient(145deg, #111827, #0b1220)",
    border: "1px solid #26354d",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
  },

  workspaceHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    padding: "20px",
    borderBottom: "1px solid #1e293b",
    background: "#ffffff03",
  },

  workspaceTitleGroup: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
  },

  botIcon: {
    width: "42px",
    height: "42px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #7c3aed25, #4f46e525)",
    border: "1px solid #7c3aed35",
    borderRadius: "13px",
  },

  workspaceTitle: {
    color: "#f1f5f9",
    fontSize: "15px",
    fontWeight: 800,
    margin: 0,
  },

  workspaceSubtitle: {
    color: "#64748b",
    fontSize: "11px",
    margin: "5px 0 0",
  },

  liveStatus: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#86efac",
    fontSize: "10px",
    fontWeight: 800,
    background: "#052e1615",
    border: "1px solid #22c55e25",
    padding: "8px 12px",
    borderRadius: "30px",
  },

  liveDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#4ade80",
  },

  chatArea: {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
  },

  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    flexWrap: "wrap",
    textAlign: "center",
    fontSize: "10px",
    color: "#64748b",
    marginTop: "22px",
    padding: "0 10px",
  },
};