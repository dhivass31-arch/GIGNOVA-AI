
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  Sparkles,
  ShieldCheck,
  UserCheck,
  Calculator,
  FileText,
  ArrowUpRight,
  Activity,
  Clock,
  Zap,
  Bot,
  BriefcaseBusiness,
  TrendingUp,
} from "lucide-react";

const tools = [
  {
    name: "AI Job Scanner",
    description: "Analyze freelance jobs and detect potential scam indicators.",
    icon: ShieldCheck,
    color: "#34d399",
    path: "/job-scanner",
    tag: "SECURITY",
  },
  {
    name: "Client Analyzer",
    description: "Evaluate client details and identify possible red flags.",
    icon: UserCheck,
    color: "#22d3ee",
    path: "/client-analyzer",
    tag: "ANALYSIS",
  },
  {
    name: "Smart Pricing",
    description: "Calculate suitable pricing for your freelance projects.",
    icon: Calculator,
    color: "#fbbf24",
    path: "/pricing",
    tag: "FINANCE",
  },
  {
    name: "Proposal Studio",
    description: "Create personalized and professional project proposals.",
    icon: FileText,
    color: "#a78bfa",
    path: "/proposal",
    tag: "PRODUCTIVITY",
  },
];

export default function Dashboard() {
  return (
    <div style={styles.layout}>
      <Sidebar />

      <main style={styles.main}>
        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <div style={styles.eyebrow}>
              <span style={styles.eyebrowDot} />
              YOUR INTELLIGENCE WORKSPACE
            </div>

            <h1 style={styles.heading}>
              Welcome to{" "}
              <span style={styles.gradientText}>GIGNOVA AI</span>
            </h1>

            <p style={styles.subtitle}>
              Your freelance intelligence starts here.
            </p>
          </div>

          <Link to="/chatbot" style={styles.linkReset}>
            <button style={styles.aiButton}>
              <Sparkles size={17} />
              Ask GIGNOVA AI
              <ArrowUpRight size={15} />
            </button>
          </Link>
        </header>

        {/* HERO BANNER */}
        <section style={styles.banner}>
          <div style={styles.bannerContent}>
            <div style={styles.bannerBadge}>
              <Sparkles size={13} />
              GIGNOVA INTELLIGENCE CORE
            </div>

            <h2 style={styles.bannerTitle}>
              Make smarter freelance
              <br />
              <span style={styles.gradientText}>
                decisions with AI.
              </span>
            </h2>

            <p style={styles.bannerDescription}>
              Analyze opportunities, protect yourself from
              suspicious clients, optimize your pricing and
              grow your freelance career with intelligent tools.
            </p>

            <div style={styles.bannerActions}>
              <Link to="/chatbot" style={styles.linkReset}>
                <button style={styles.primaryButton}>
                  <Bot size={17} />
                  Start Conversation
                  <ArrowUpRight size={15} />
                </button>
              </Link>

              <Link to="/job-scanner" style={styles.linkReset}>
                <button style={styles.secondaryButton}>
                  Explore Tools
                </button>
              </Link>
            </div>
          </div>

          <div style={styles.bannerVisual}>
            <div style={styles.orbitOuter} />
            <div style={styles.orbitInner} />

            <div style={styles.heroCore}>
              <Sparkles size={48} color="#c4b5fd" />
            </div>

            <div style={styles.floatingIconOne}>
              <ShieldCheck size={23} color="#34d399" />
            </div>

            <div style={styles.floatingIconTwo}>
              <Zap size={22} color="#67e8f9" />
            </div>

            <div style={styles.floatingIconThree}>
              <TrendingUp size={21} color="#fbbf24" />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={styles.statsGrid}>
          {[
            {
              title: "AI TOOLS",
              value: "04",
              description: "Intelligent utilities",
              icon: Sparkles,
              color: "#a78bfa",
            },
            {
              title: "WORKSPACE",
              value: "Active",
              description: "Ready to use",
              icon: Activity,
              color: "#34d399",
            },
            {
              title: "QUICK ACCESS",
              value: "Ready",
              description: "Your tools are available",
              icon: Clock,
              color: "#22d3ee",
            },
            {
              title: "AI ASSISTANT",
              value: "Online",
              description: "Connect to your AI",
              icon: Bot,
              color: "#fbbf24",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.title} style={styles.statCard}>
                <div style={styles.statTop}>
                  <span style={styles.statTitle}>
                    {stat.title}
                  </span>

                  <div
                    style={{
                      ...styles.statIcon,
                      color: stat.color,
                      background: `${stat.color}12`,
                    }}
                  >
                    <Icon size={19} />
                  </div>
                </div>

                <h2 style={styles.statValue}>
                  {stat.value}
                </h2>

                <p style={styles.statDescription}>
                  {stat.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* TOOLKIT */}
        <section style={styles.toolSection}>
          <div style={styles.sectionHeader}>
            <div>
              <p style={styles.sectionEyebrow}>
                YOUR AI TOOLKIT
              </p>

              <h2 style={styles.sectionTitle}>
                Intelligent Tools
              </h2>

              <p style={styles.sectionDescription}>
                Everything you need to work smarter as a freelancer.
              </p>
            </div>

            <div style={styles.availableBadge}>
              <span style={styles.availableDot} />
              4 TOOLS AVAILABLE
            </div>
          </div>

          <div style={styles.toolsGrid}>
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  to={tool.path}
                  key={tool.name}
                  style={styles.linkReset}
                >
                  <div style={styles.toolCard}>
                    <div style={styles.toolCardTop}>
                      <div
                        style={{
                          ...styles.toolIcon,
                          color: tool.color,
                          background: `${tool.color}12`,
                          border: `1px solid ${tool.color}25`,
                        }}
                      >
                        <Icon size={23} />
                      </div>

                      <span style={styles.toolTag}>
                        {tool.tag}
                      </span>
                    </div>

                    <h3 style={styles.toolTitle}>
                      {tool.name}
                    </h3>

                    <p style={styles.toolDescription}>
                      {tool.description}
                    </p>

                    <div style={styles.toolFooter}>
                      <span style={styles.toolLink}>
                        Open Tool
                      </span>

                      <div
                        style={{
                          ...styles.arrowIcon,
                          color: tool.color,
                        }}
                      >
                        <ArrowUpRight size={17} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* QUICK ACCESS */}
        <section style={styles.quickAccess}>
          <div style={styles.quickAccessLeft}>
            <div style={styles.quickIcon}>
              <Bot size={25} />
            </div>

            <div>
              <p style={styles.sectionEyebrow}>
                QUICK ACCESS
              </p>

              <h2 style={styles.quickTitle}>
                Your AI Assistant
              </h2>

              <p style={styles.quickDescription}>
                Ask questions about freelancing, pricing,
                clients and professional growth.
              </p>
            </div>
          </div>

          <Link to="/chatbot" style={styles.linkReset}>
            <button style={styles.primaryButton}>
              <Sparkles size={17} />
              Open AI Chat
              <ArrowUpRight size={15} />
            </button>
          </Link>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <div style={styles.footerLogo}>
            <Sparkles size={13} />
            GIGNOVA AI
          </div>

          <span>
            © 2026 · Freelance Intelligence Platform
          </span>

          <span style={styles.footerStatus}>
            <span style={styles.availableDot} />
            Workspace Active
          </span>
        </footer>
      </main>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#080b14",
    color: "#ffffff",
  },

  main: {
    flex: 1,
    minWidth: 0,
    padding: "clamp(20px, 3.5vw, 42px)",
    overflow: "hidden",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },

  eyebrow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#a78bfa",
    fontSize: "10px",
    letterSpacing: "2px",
    fontWeight: 700,
    marginBottom: "12px",
  },

  eyebrowDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#a78bfa",
  },

  heading: {
    fontSize: "clamp(22px, 3vw, 34px)",
    fontWeight: 800,
    margin: 0,
    lineHeight: 1.4,
  },

  gradientText: {
    background: "linear-gradient(90deg, #a78bfa, #67e8f9)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    color: "#64748b",
    fontSize: "13px",
    marginTop: "10px",
  },

  linkReset: {
    textDecoration: "none",
    color: "inherit",
  },

  aiButton: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "12px 17px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #6d4aff, #8b5cf6)",
    border: "1px solid #a78bfa50",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 5px 20px #8b5cf620",
  },

  banner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "30px",
    flexWrap: "wrap",
    padding: "clamp(24px, 4vw, 40px)",
    borderRadius: "24px",
    border: "1px solid #8b5cf630",
    background:
      "radial-gradient(ellipse at 80% 20%, #27204b 0%, transparent 45%), linear-gradient(120deg, #17122b, #111522 65%, #0c1726)",
    overflow: "hidden",
    position: "relative",
  },

  bannerContent: {
    maxWidth: "570px",
    flex: "1 1 350px",
  },

  bannerBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 12px",
    borderRadius: "30px",
    background: "#8b5cf620",
    border: "1px solid #8b5cf630",
    color: "#c4b5fd",
    fontSize: "10px",
    letterSpacing: "1px",
    fontWeight: 700,
  },

  bannerTitle: {
    fontSize: "clamp(26px, 3.5vw, 38px)",
    lineHeight: 1.4,
    fontWeight: 800,
    margin: "22px 0 15px",
  },

  bannerDescription: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.9,
    maxWidth: "500px",
    margin: 0,
  },

  bannerActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "25px",
  },

  primaryButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "13px 17px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #6d4aff, #8b5cf6)",
    border: "1px solid #a78bfa40",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },

  secondaryButton: {
    padding: "13px 17px",
    borderRadius: "12px",
    background: "#ffffff08",
    border: "1px solid #ffffff15",
    color: "#cbd5e1",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },

  bannerVisual: {
    width: "190px",
    height: "190px",
    position: "relative",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "auto",
  },

  orbitOuter: {
    position: "absolute",
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    border: "1px solid #8b5cf630",
  },

  orbitInner: {
    position: "absolute",
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    border: "1px solid #67e8f930",
    background: "radial-gradient(circle, #31215c, #111522)",
  },

  heroCore: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    width: "100px",
    height: "100px",
    borderRadius: "28px",
    background: "linear-gradient(135deg, #6d4aff30, #67e8f910)",
    border: "1px solid #a78bfa30",
    boxShadow: "0 0 40px #8b5cf620",
  },

  floatingIconOne: {
    position: "absolute",
    top: "5px",
    right: "0",
    padding: "12px",
    borderRadius: "14px",
    background: "#111522",
    border: "1px solid #34d39930",
  },

  floatingIconTwo: {
    position: "absolute",
    bottom: "15px",
    left: "0",
    padding: "12px",
    borderRadius: "14px",
    background: "#111522",
    border: "1px solid #67e8f930",
  },

  floatingIconThree: {
    position: "absolute",
    bottom: "0",
    right: "10px",
    padding: "10px",
    borderRadius: "14px",
    background: "#111522",
    border: "1px solid #fbbf2430",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "15px",
    marginTop: "24px",
  },

  statCard: {
    background: "linear-gradient(145deg, #111522, #0d111d)",
    border: "1px solid #ffffff10",
    borderRadius: "17px",
    padding: "20px",
  },

  statTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
  },

  statTitle: {
    color: "#64748b",
    fontSize: "10px",
    letterSpacing: "1px",
    fontWeight: 700,
  },

  statIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "36px",
    height: "36px",
    borderRadius: "11px",
  },

  statValue: {
    fontSize: "26px",
    fontWeight: 800,
    margin: "16px 0 7px",
  },

  statDescription: {
    color: "#64748b",
    fontSize: "11px",
    margin: 0,
  },

  toolSection: {
    marginTop: "40px",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "22px",
  },

  sectionEyebrow: {
    color: "#a78bfa",
    fontSize: "10px",
    letterSpacing: "2px",
    fontWeight: 700,
    margin: "0 0 10px",
  },

  sectionTitle: {
    fontSize: "23px",
    fontWeight: 800,
    margin: 0,
  },

  sectionDescription: {
    color: "#64748b",
    fontSize: "12px",
    marginTop: "9px",
  },

  availableBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#34d399",
    background: "#34d39910",
    border: "1px solid #34d39920",
    padding: "9px 12px",
    borderRadius: "20px",
    fontSize: "10px",
    letterSpacing: "0.5px",
  },

  availableDot: {
    width: "6px",
    height: "6px",
    background: "#34d399",
    borderRadius: "50%",
  },

  toolsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },

  toolCard: {
    background: "linear-gradient(145deg, #111522, #0d111d)",
    border: "1px solid #ffffff10",
    borderRadius: "19px",
    padding: "23px",
    minHeight: "220px",
    transition: "all 0.2s ease",
  },

  toolCardTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "22px",
  },

  toolIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "48px",
    height: "48px",
    borderRadius: "14px",
  },

  toolTag: {
    color: "#64748b",
    fontSize: "9px",
    letterSpacing: "1px",
    fontWeight: 700,
    background: "#ffffff05",
    border: "1px solid #ffffff0d",
    padding: "6px 8px",
    borderRadius: "7px",
  },

  toolTitle: {
    color: "#f1f5f9",
    fontSize: "15px",
    fontWeight: 700,
    margin: "0 0 10px",
  },

  toolDescription: {
    color: "#8490a7",
    fontSize: "12px",
    lineHeight: 1.8,
    margin: 0,
    minHeight: "44px",
  },

  toolFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "20px",
    paddingTop: "15px",
    borderTop: "1px solid #ffffff0d",
  },

  toolLink: {
    color: "#a78bfa",
    fontSize: "11px",
    fontWeight: 700,
  },

  arrowIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  quickAccess: {
    marginTop: "35px",
    padding: "25px",
    background:
      "linear-gradient(120deg, #15122b, #111522 70%)",
    border: "1px solid #8b5cf625",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },

  quickAccessLeft: {
    display: "flex",
    alignItems: "center",
    gap: "17px",
  },

  quickIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "52px",
    height: "52px",
    borderRadius: "15px",
    color: "#c4b5fd",
    background: "#8b5cf620",
    border: "1px solid #8b5cf630",
    flexShrink: 0,
  },

  quickTitle: {
    fontSize: "20px",
    fontWeight: 800,
    margin: 0,
  },

  quickDescription: {
    color: "#8490a7",
    fontSize: "12px",
    lineHeight: 1.7,
    margin: "9px 0 0",
  },

  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "15px",
    color: "#475569",
    fontSize: "10px",
    marginTop: "35px",
    padding: "20px 5px",
    borderTop: "1px solid #ffffff0a",
  },

  footerLogo: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#a78bfa",
    fontWeight: 800,
    letterSpacing: "1px",
  },

  footerStatus: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#64748b",
  },
};
