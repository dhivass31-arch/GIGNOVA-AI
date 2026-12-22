
import { useState } from "react";
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  UserRound,
  BriefcaseBusiness,
  Code2,
  ArrowRight,
  Clock,
  IndianRupee,
  CreditCard,
  Download,
  RotateCcw,
  ShieldCheck,
  Target,
  Layers,
  Send,
} from "lucide-react";

export default function Proposal() {
  const [client, setClient] = useState("");
  const [project, setProject] = useState("");
  const [skills, setSkills] = useState("");
  const [timeline, setTimeline] = useState("30 Days");
  const [budget, setBudget] = useState("75000");
  const [paymentTerms, setPaymentTerms] = useState(
    "30% advance, 40% after development, 30% after final delivery"
  );
  const [proposal, setProposal] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const generateProposal = () => {
    if (!client.trim() || !project.trim() || !skills.trim()) {
      setError("Please complete Client Name, Project Requirements, and Skills.");
      return;
    }

    const date = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const generated = `PROJECT PROPOSAL
${client.trim()}

Prepared by: GIGNOVA AI Project Proposal Studio
Proposal Date: ${date}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

01. EXECUTIVE SUMMARY

Dear ${client.trim()},

Thank you for the opportunity to present this project proposal.

I am pleased to propose a professional solution tailored to your business requirements. This proposal outlines the project scope, implementation approach, technical expertise, estimated timeline, and investment required to deliver a reliable and high-quality solution.

My objective is to deliver a solution that meets your expectations while maintaining quality, performance, scalability, and effective communication throughout the development process.

02. PROJECT OVERVIEW

${project.trim()}

03. PROJECT OBJECTIVES

• Deliver a solution aligned with the client's business goals.
• Ensure a professional and user-friendly experience.
• Implement reliable and maintainable technical architecture.
• Maintain quality standards throughout development.
• Deliver the project within the mutually agreed timeline.

04. SCOPE OF WORK

The proposed project scope includes:

• Requirement analysis and project planning.
• UI/UX design and development planning.
• Frontend and backend implementation as required.
• Database integration and API development where applicable.
• Testing, debugging, and quality assurance.
• Final deployment and project handover.

Final deliverables will be confirmed based on the agreed project requirements.

05. TECHNOLOGY STACK & EXPERTISE

${skills.trim()}

The selected technologies will be used according to project requirements, compatibility, performance, and maintainability.

06. PROJECT TIMELINE

Estimated Duration: ${timeline}

The project will be completed through the following phases:

Phase 1 — Requirement Analysis & Planning
Define project requirements, objectives, and deliverables.

Phase 2 — Design & Development
Implement the agreed features and technical components.

Phase 3 — Testing & Quality Assurance
Perform testing, debugging, and necessary improvements.

Phase 4 — Final Delivery
Complete deployment, handover, and final review.

07. PROJECT INVESTMENT

Estimated Project Budget: ₹${Number(budget || 0).toLocaleString("en-IN")}

The above amount is an estimate and may be adjusted based on the final agreed scope.

08. PAYMENT TERMS

${paymentTerms.trim()}

Payments will be aligned with the agreed project milestones.

09. COMMUNICATION & SUPPORT

• Regular project progress updates.
• Transparent communication regarding milestones.
• Timely clarification of requirements.
• Post-delivery support as mutually agreed.

10. TERMS & CONDITIONS

• Project scope will be finalized before development begins.
• Additional requirements may involve revised costs and timelines.
• Delivery timelines depend on timely client feedback and approvals.
• Final deliverables will be handed over upon completion of agreed payment terms.
• Any additional maintenance or support will be agreed separately.

11. CONCLUSION

I look forward to collaborating with ${client.trim()} and delivering a professional solution that supports your business objectives.

Thank you for your time and consideration.

Best Regards,
GIGNOVA AI Proposal Studio

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
END OF PROPOSAL`;

    setProposal(generated);
    setCopied(false);
    setError("");
  };

  const copyProposal = async () => {
    try {
      await navigator.clipboard.writeText(proposal);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copy failed. Please select and copy the proposal manually.");
    }
  };

  const downloadProposal = () => {
    const blob = new Blob([proposal], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${client.trim().replace(/\s+/g, "_") || "Project"}_Proposal.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setClient("");
    setProject("");
    setSkills("");
    setTimeline("30 Days");
    setBudget("75000");
    setPaymentTerms(
      "30% advance, 40% after development, 30% after final delivery"
    );
    setProposal("");
    setCopied(false);
    setError("");
  };

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px 22px 75px",
      background:
        "radial-gradient(ellipse at top left, #172554 0%, #0b1020 40%, #080c18 100%)",
      color: "#f8fafc",
      fontFamily: "Inter, Arial, sans-serif",
      boxSizing: "border-box",
    },

    container: {
      maxWidth: "1100px",
      margin: "0 auto",
    },

    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "9px",
      padding: "9px 14px",
      border: "1px solid #8b5cf635",
      background: "#8b5cf615",
      color: "#c4b5fd",
      borderRadius: "30px",
      fontSize: "12px",
      fontWeight: "800",
      letterSpacing: "1px",
      marginBottom: "20px",
    },

    heading: {
      fontSize: "clamp(30px, 5vw, 46px)",
      fontWeight: "800",
      letterSpacing: "-1.5px",
      lineHeight: "1.2",
      margin: "0 0 15px",
      background: "linear-gradient(90deg, #ffffff, #c4b5fd, #818cf8)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    subtitle: {
      maxWidth: "720px",
      color: "#94a3b8",
      fontSize: "15px",
      lineHeight: "1.8",
      margin: "0 0 32px",
    },

    card: {
      background: "linear-gradient(145deg, #111a2d, #0e1728)",
      border: "1px solid #26334b",
      borderRadius: "20px",
      padding: "clamp(18px, 4vw, 30px)",
      marginBottom: "25px",
      boxShadow: "0 15px 45px #00000020",
    },

    cardHeader: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      marginBottom: "25px",
    },

    iconBox: {
      width: "48px",
      height: "48px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
      borderRadius: "14px",
      flexShrink: 0,
    },

    cardTitle: {
      fontSize: "19px",
      fontWeight: "750",
      margin: "0 0 5px",
      color: "#f1f5f9",
    },

    cardSubtitle: {
      fontSize: "13px",
      color: "#8492a8",
      margin: 0,
      lineHeight: "1.6",
    },

    label: {
      display: "block",
      color: "#cbd5e1",
      fontSize: "13px",
      fontWeight: "700",
      marginBottom: "10px",
      marginTop: "22px",
    },

    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "14px 16px",
      background: "#080e1b",
      border: "1px solid #334155",
      borderRadius: "12px",
      color: "#f8fafc",
      fontSize: "14px",
      outline: "none",
      fontFamily: "inherit",
      lineHeight: "1.7",
    },

    textarea: {
      minHeight: "140px",
      resize: "vertical",
    },

    button: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      padding: "15px 20px",
      border: "none",
      borderRadius: "12px",
      background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
      color: "#fff",
      fontSize: "14px",
      fontWeight: "750",
      cursor: "pointer",
      boxShadow: "0 8px 25px #7c3aed30",
    },

    secondaryButton: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "9px",
      padding: "14px 18px",
      background: "#1e293b",
      color: "#cbd5e1",
      border: "1px solid #334155",
      borderRadius: "12px",
      fontSize: "14px",
      fontWeight: "650",
      cursor: "pointer",
    },

    error: {
      marginTop: "18px",
      padding: "14px",
      background: "#7f1d1d20",
      border: "1px solid #ef444440",
      borderRadius: "12px",
      color: "#fca5a5",
      fontSize: "13px",
      lineHeight: "1.7",
    },

    previewOuter: {
      background: "#111a2d",
      border: "1px solid #26334b",
      borderRadius: "20px",
      padding: "10px",
    },

    document: {
      background: "#ffffff",
      color: "#1e293b",
      borderRadius: "14px",
      padding: "clamp(20px, 5vw, 50px)",
    },

    documentHeader: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      paddingBottom: "20px",
      marginBottom: "25px",
      borderBottom: "2px solid #7c3aed",
    },

    documentTitle: {
      fontSize: "22px",
      fontWeight: "800",
      margin: "0 0 5px",
      color: "#0f172a",
    },

    documentSubtitle: {
      fontSize: "12px",
      color: "#64748b",
      margin: 0,
    },

    previewTextarea: {
      width: "100%",
      minHeight: "700px",
      boxSizing: "border-box",
      border: "none",
      outline: "none",
      background: "transparent",
      color: "#334155",
      fontSize: "14px",
      lineHeight: "1.9",
      resize: "vertical",
      fontFamily: "Arial, sans-serif",
      whiteSpace: "pre-wrap",
    },

    previewButtons: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
      padding: "10px",
    },

    info: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      padding: "15px",
      background: "#172033",
      border: "1px solid #334155",
      borderRadius: "12px",
      color: "#94a3b8",
      fontSize: "12px",
      lineHeight: "1.8",
      marginTop: "18px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div>
          <div style={styles.eyebrow}>
            <Sparkles size={15} />
            GIGNOVA AI • PROPOSAL STUDIO
          </div>

          <h1 style={styles.heading}>
            AI Proposal <span>Generator</span>
          </h1>

          <p style={styles.subtitle}>
            Create structured, professional project proposals with clear
            deliverables, timelines, investment estimates, and payment terms.
            Present your expertise with confidence.
          </p>
        </div>

        {/* FORM */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <FileText size={24} color="#fff" />
            </div>

            <div>
              <h2 style={styles.cardTitle}>Proposal Configuration</h2>
              <p style={styles.cardSubtitle}>
                Configure your project details and commercial terms.
              </p>
            </div>
          </div>

          <label style={styles.label}>
            <UserRound size={15} style={{ verticalAlign: "middle" }} /> Client
            / Company Name
          </label>

          <input
            style={styles.input}
            value={client}
            onChange={(e) => {
              setClient(e.target.value);
              setError("");
            }}
            placeholder="e.g. TechNova Solutions"
          />

          <label style={styles.label}>
            <Target size={15} style={{ verticalAlign: "middle" }} /> Project
            Requirements
          </label>

          <textarea
            style={{ ...styles.input, ...styles.textarea }}
            value={project}
            onChange={(e) => {
              setProject(e.target.value);
              setError("");
            }}
            placeholder="Describe the project objectives, features, deliverables, and business requirements..."
          />

          <label style={styles.label}>
            <Code2 size={15} style={{ verticalAlign: "middle" }} /> Your
            Skills & Technology Stack
          </label>

          <textarea
            style={{ ...styles.input, minHeight: "100px", resize: "vertical" }}
            value={skills}
            onChange={(e) => {
              setSkills(e.target.value);
              setError("");
            }}
            placeholder="React.js, Python, Flask, SQL, REST APIs, Web Security..."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            <div>
              <label style={styles.label}>
                <Clock size={15} style={{ verticalAlign: "middle" }} /> Project
                Timeline
              </label>

              <select
                style={styles.input}
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
              >
                <option value="7 Days">7 Days</option>
                <option value="14 Days">14 Days</option>
                <option value="30 Days">30 Days</option>
                <option value="45 Days">45 Days</option>
                <option value="60 Days">60 Days</option>
                <option value="90 Days">90 Days</option>
                <option value="To Be Agreed">To Be Agreed</option>
              </select>
            </div>

            <div>
              <label style={styles.label}>
                <IndianRupee size={15} style={{ verticalAlign: "middle" }} />{" "}
                Estimated Budget (INR)
              </label>

              <input
                style={styles.input}
                type="number"
                min="0"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Enter project budget"
              />
            </div>
          </div>

          <label style={styles.label}>
            <CreditCard size={15} style={{ verticalAlign: "middle" }} /> Payment
            Terms
          </label>

          <textarea
            style={{ ...styles.input, minHeight: "85px", resize: "vertical" }}
            value={paymentTerms}
            onChange={(e) => setPaymentTerms(e.target.value)}
            placeholder="Define payment milestones..."
          />

          {error && <div style={styles.error}>{error}</div>}

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "28px",
            }}
          >
            <button style={styles.button} onClick={generateProposal}>
              <Sparkles size={18} />
              Generate Proposal
              <ArrowRight size={18} />
            </button>

            <button style={styles.secondaryButton} onClick={resetForm}>
              <RotateCcw size={16} />
              Reset Form
            </button>
          </div>
        </div>

        {/* PROPOSAL PREVIEW */}
        {proposal && (
          <div style={{ marginTop: "35px" }}>
            <div style={{ marginBottom: "20px" }}>
              <div style={styles.eyebrow}>
                <Check size={14} />
                DOCUMENT GENERATED
              </div>

              <h2
                style={{
                  fontSize: "27px",
                  fontWeight: "800",
                  margin: "0 0 10px",
                  color: "#f8fafc",
                }}
              >
                Proposal Preview
              </h2>

              <p style={styles.cardSubtitle}>
                Review the generated proposal before sharing it with your client.
              </p>
            </div>

            <div style={styles.previewOuter}>
              <div style={styles.document}>
                <div style={styles.documentHeader}>
                  <div
                    style={{
                      width: "45px",
                      height: "45px",
                      background: "#7c3aed15",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FileText color="#7c3aed" size={24} />
                  </div>

                  <div>
                    <h3 style={styles.documentTitle}>
                      Project Proposal
                    </h3>

                    <p style={styles.documentSubtitle}>
                      Prepared for {client.trim()}
                    </p>
                  </div>
                </div>

                <textarea
                  value={proposal}
                  readOnly
                  style={styles.previewTextarea}
                />
              </div>

              <div style={styles.previewButtons}>
                <button
                  onClick={copyProposal}
                  style={{
                    ...styles.button,
                    background: copied
                      ? "linear-gradient(135deg, #059669, #047857)"
                      : "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    flex: "1",
                    minWidth: "170px",
                  }}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? "Copied Successfully!" : "Copy Proposal"}
                </button>

                <button
                  onClick={downloadProposal}
                  style={{
                    ...styles.secondaryButton,
                    flex: "1",
                    minWidth: "170px",
                  }}
                >
                  <Download size={18} />
                  Download Proposal
                </button>
              </div>
            </div>

            <div style={styles.info}>
              <ShieldCheck size={19} color="#a78bfa" style={{ flexShrink: 0 }} />
              <span>
                Review all project requirements, budget, and payment terms
                before sharing. This generated document is a draft and should
                be customized and mutually agreed upon by both parties.
              </span>
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!proposal && (
          <div
            style={{
              textAlign: "center",
              padding: "35px 20px",
              color: "#64748b",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "18px",
                background: "#8b5cf615",
                border: "1px solid #8b5cf625",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Layers size={27} color="#a78bfa" />
            </div>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "15px",
                fontWeight: "700",
                margin: "0 0 8px",
              }}
            >
              Ready to Build Your Proposal
            </p>

            <p style={{ fontSize: "13px", lineHeight: "1.8", margin: 0 }}>
              Enter your project details above to generate a professional
              proposal document.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
