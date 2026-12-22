
import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  UserCheck,
  Calculator,
  FileText,
  ArrowUpRight,
  Zap,
  BrainCircuit,
  Globe,
  ChevronRight
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "AI Job Scanner",
    desc: "Detect suspicious freelance job posts and identify potential scam indicators.",
    color: "#8b5cf6",
    path: "/job-scanner"
  },
  {
    icon: UserCheck,
    title: "Client Intelligence",
    desc: "Analyze client information, payment terms and trust-related red flags.",
    color: "#06b6d4",
    path: "/client-analyzer"
  },
  {
    icon: Calculator,
    title: "Smart Pricing",
    desc: "Discover suitable project pricing based on skills and complexity.",
    color: "#10b981",
    path: "/pricing"
  },
  {
    icon: FileText,
    title: "Proposal Studio",
    desc: "Create professional, customized proposals for freelance projects.",
    color: "#f59e0b",
    path: "/proposal"
  }
];

export default function Home() {
  return (
    <div>
      <section style={styles.hero}>
        <div style={styles.glow} />

        <div style={styles.badge}>
          <Sparkles size={14} color="#c4b5fd" />
          <span>THE FUTURE OF FREELANCING</span>
        </div>

        <h1 style={styles.heading}>
          Your Freelance Career.
          <br />
          <span className="gradient-text">
            Powered by Intelligence.
          </span>
        </h1>

        <p style={styles.subtitle}>
          One intelligent workspace to analyze opportunities,
          understand clients, create proposals and grow your
          freelance career with confidence.
        </p>

        <div style={styles.buttons}>
          <Link to="/dashboard">
            <button className="primary-btn" style={styles.mainBtn}>
              Launch Workspace <ArrowUpRight size={18} />
            </button>
          </Link>

          <Link to="/chatbot">
            <button className="secondary-btn" style={styles.secondaryBtn}>
              Explore AI Assistant <ChevronRight size={18} />
            </button>
          </Link>
        </div>

        <div style={styles.heroVisual}>
          <div style={styles.orbit1} />
          <div style={styles.orbit2} />

          <div style={styles.core}>
            <BrainCircuit size={62} color="#c4b5fd" />
            <div style={styles.coreText}>GIGNOVA</div>
            <div style={styles.coreSub}>INTELLIGENCE CORE</div>
          </div>

          <div style={{ ...styles.floatCard, top: "14%", left: "8%" }}>
            <ShieldCheck color="#34d399" size={20} />
            <div>
              <strong>Job Safety</strong>
              <p style={styles.floatText}>AI-powered analysis</p>
            </div>
          </div>

          <div style={{ ...styles.floatCard, bottom: "18%", right: "6%" }}>
            <Sparkles color="#a78bfa" size={20} />
            <div>
              <strong>Smart Proposals</strong>
              <p style={styles.floatText}>Professional writing</p>
            </div>
          </div>

          <div style={{ ...styles.floatCard, top: "45%", right: "2%" }}>
            <Zap color="#fbbf24" size={20} />
            <div>
              <strong>AI Intelligence</strong>
              <p style={styles.floatText}>Your freelance copilot</p>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.featuresSection}>
        <div style={styles.sectionTop}>
          <div>
            <p style={styles.eyebrow}>INTELLIGENT TOOLS</p>
            <h2 style={styles.sectionTitle}>
              Everything you need.
              <br />
              <span className="gradient-text">
                All in one workspace.
              </span>
            </h2>
          </div>

          <Link to="/dashboard" style={styles.explore}>
            Explore Workspace ↗
          </Link>
        </div>

        <div style={styles.grid}>
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link to={feature.path} key={feature.title}>
                <div style={styles.featureCard}>
                  <div
                    style={{
                      ...styles.featureIcon,
                      color: feature.color,
                      background: `${feature.color}15`
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 style={styles.featureTitle}>
                    {feature.title}
                  </h3>

                  <p style={styles.featureDesc}>
                    {feature.desc}
                  </p>

                  <div style={styles.cardLink}>
                    Explore tool <ArrowUpRight size={15} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section style={styles.cta}>
        <div style={styles.ctaIcon}>
          <Globe size={26} color="#c4b5fd" />
        </div>

        <h2>
          Work smarter.
          <br />
          <span className="gradient-text">
            Freelance better.
          </span>
        </h2>

        <p>
          Let intelligence guide your next freelance opportunity.
        </p>

        <Link to="/signup">
          <button className="primary-btn" style={{ marginTop: 25 }}>
            Get Started with GIGNOVA AI ↗
          </button>
        </Link>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    position: "relative",
    overflow: "hidden",
    padding: "90px 20px 50px",
    textAlign: "center"
  },

  glow: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "#7c3aed15",
    filter: "blur(100px)",
    borderRadius: "50%",
    top: "0",
    left: "50%",
    transform: "translateX(-50%)",
    pointerEvents: "none"
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    border: "1px solid #8b5cf630",
    background: "#8b5cf610",
    padding: "9px 15px",
    borderRadius: "30px",
    fontSize: "10px",
    letterSpacing: "1.5px",
    color: "#c4b5fd",
    position: "relative"
  },

  heading: {
    fontSize: "clamp(32px, 6vw, 66px)",
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: "-2px",
    marginTop: "30px",
    position: "relative"
  },

  subtitle: {
    maxWidth: "600px",
    margin: "25px auto",
    color: "#94a3b8",
    fontSize: "15px",
    lineHeight: 1.9
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "30px"
  },

  mainBtn: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  secondaryBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  heroVisual: {
    height: "400px",
    maxWidth: "850px",
    margin: "50px auto 0",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  orbit1: {
    width: "300px",
    height: "300px",
    border: "1px solid #8b5cf630",
    borderRadius: "50%",
    position: "absolute"
  },

  orbit2: {
    width: "220px",
    height: "220px",
    border: "1px dashed #67e8f930",
    borderRadius: "50%",
    position: "absolute"
  },

  core: {
    width: "170px",
    height: "170px",
    borderRadius: "50%",
    background: "radial-gradient(circle,#31215c,#111522 70%)",
    border: "1px solid #8b5cf660",
    boxShadow: "0 0 80px #7c3aed30",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    gap: "5px",
    zIndex: 2
  },

  coreText: {
    fontWeight: 800,
    fontSize: "14px",
    letterSpacing: "2px"
  },

  coreSub: {
    fontSize: "7px",
    letterSpacing: "2px",
    color: "#a78bfa"
  },

  floatCard: {
    position: "absolute",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#111522",
    border: "1px solid #ffffff15",
    padding: "15px",
    borderRadius: "14px",
    textAlign: "left",
    zIndex: 3,
    boxShadow: "0 15px 50px #00000030"
  },

  floatText: {
    color: "#64748b",
    fontSize: "10px",
    marginTop: "5px"
  },

  featuresSection: {
    padding: "70px 6%"
  },

  sectionTop: {
    display: "flex",
    alignItems: "end",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "35px"
  },

  eyebrow: {
    fontSize: "10px",
    letterSpacing: "3px",
    color: "#a78bfa",
    marginBottom: "15px"
  },

  sectionTitle: {
    fontSize: "clamp(25px,4vw,42px)",
    fontWeight: 800,
    lineHeight: 1.3
  },

  explore: {
    color: "#a78bfa",
    fontSize: "13px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "18px"
  },

  featureCard: {
    background: "#111522",
    border: "1px solid #ffffff10",
    borderRadius: "20px",
    padding: "25px",
    minHeight: "230px",
    transition: "transform 0.2s"
  },

  featureIcon: {
    padding: "13px",
    borderRadius: "14px",
    width: "52px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "25px"
  },

  featureTitle: {
    fontSize: "16px",
    marginBottom: "12px"
  },

  featureDesc: {
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: 1.8
  },

  cardLink: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#a78bfa",
    fontSize: "11px",
    marginTop: "22px"
  },

  cta: {
    textAlign: "center",
    padding: "80px 20px",
    background: "radial-gradient(ellipse at center,#17122b,#080b14 70%)"
  },

  ctaIcon: {
    display: "inline-flex",
    padding: "16px",
    background: "#8b5cf620",
    borderRadius: "16px",
    marginBottom: "25px"
  }
};
