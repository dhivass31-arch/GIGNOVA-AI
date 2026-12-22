
import React, { useState } from "react";
import { scanJob as scanJobAPI } from "../services/api";
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Loader2,
  Sparkles,
  FileText,
  AlertTriangle,
  CheckCircle2,
  X,
  ScanSearch,
  RotateCcw,
  Activity,
  BadgeCheck,
  BriefcaseBusiness,
} from "lucide-react";

function JobScanner() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const wordCount = jobDescription.trim()
    ? jobDescription.trim().split(/\s+/).length
    : 0;

  const scanJob = async () => {
    if (!jobDescription.trim()) {
      setError("Please enter a job description before scanning.");
      return;
    }

    if (jobDescription.trim().split(/\s+/).length < 10) {
      setError("Please enter a more detailed job description (at least 10 words).");
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const data = await scanJobAPI(jobDescription);

      const skills = Array.isArray(data.skills)
        ? data.skills
        : Array.isArray(data.found_skills)
        ? data.found_skills
        : [];

      const suspicious = Array.isArray(data.suspicious)
        ? data.suspicious
        : Array.isArray(data.warning_phrases)
        ? data.warning_phrases
        : [];

      setResult({
        skills,
        suspicious,
        wordCount:
          data.word_count ||
          data.wordCount ||
          jobDescription.trim().split(/\s+/).length,
        risk: data.risk || data.risk_level || null,
        score:
          data.risk_score ??
          data.score ??
          data.safety_score ??
          null,
        message: data.message || null,
        summary: data.summary || data.analysis || null,
      });
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Backend connection failed. Please ensure Flask backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetScanner = () => {
    setJobDescription("");
    setResult(null);
    setError("");
  };

  const getRiskColor = (risk) => {
    const value = String(risk || "").toLowerCase();

    if (value.includes("critical") || value.includes("high")) {
      return "#fb7185";
    }

    if (value.includes("medium") || value.includes("moderate")) {
      return "#fbbf24";
    }

    if (value.includes("low")) {
      return "#34d399";
    }

    return "#a78bfa";
  };

  const getRiskBackground = (risk) => {
    const color = getRiskColor(risk);
    return `${color}15`;
  };

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px 22px 70px",
      background:
        "radial-gradient(ellipse at top left, #172554 0%, #0b1020 38%, #080c18 100%)",
      color: "#f8fafc",
      fontFamily: "Inter, Arial, sans-serif",
      boxSizing: "border-box",
    },

    container: {
      maxWidth: "1100px",
      margin: "0 auto",
    },

    topLabel: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 13px",
      background: "#8b5cf615",
      border: "1px solid #8b5cf635",
      borderRadius: "30px",
      color: "#c4b5fd",
      fontSize: "12px",
      fontWeight: "700",
      letterSpacing: "1px",
      marginBottom: "20px",
    },

    heading: {
      fontSize: "clamp(30px, 5vw, 44px)",
      fontWeight: "800",
      letterSpacing: "-1.5px",
      lineHeight: "1.2",
      margin: "0 0 14px",
      background: "linear-gradient(90deg, #ffffff, #c4b5fd, #818cf8)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    subtitle: {
      color: "#94a3b8",
      fontSize: "15px",
      lineHeight: "1.8",
      maxWidth: "700px",
      marginBottom: "32px",
    },

    card: {
      background: "linear-gradient(145deg, #111a2d, #0e1728)",
      border: "1px solid #26334b",
      borderRadius: "20px",
      padding: "clamp(18px, 4vw, 28px)",
      marginBottom: "24px",
      boxShadow: "0 15px 45px #00000020",
    },

    cardHeader: {
      display: "flex",
      alignItems: "center",
      gap: "13px",
      marginBottom: "24px",
    },

    iconBox: {
      width: "46px",
      height: "46px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
      borderRadius: "13px",
      color: "#fff",
      flexShrink: 0,
    },

    cardTitle: {
      fontSize: "18px",
      fontWeight: "700",
      margin: "0 0 5px",
      color: "#f1f5f9",
    },

    cardSubtitle: {
      color: "#8492a8",
      fontSize: "13px",
      margin: 0,
    },

    label: {
      display: "block",
      fontSize: "14px",
      fontWeight: "600",
      color: "#e2e8f0",
      marginBottom: "12px",
    },

    textarea: {
      width: "100%",
      minHeight: "240px",
      padding: "18px",
      boxSizing: "border-box",
      background: "#080e1b",
      color: "#f8fafc",
      border: "1px solid #334155",
      borderRadius: "14px",
      fontSize: "14px",
      lineHeight: "1.8",
      resize: "vertical",
      outline: "none",
      fontFamily: "inherit",
      transition: "border 0.2s ease",
    },

    inputFooter: {
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "12px",
      marginTop: "12px",
      color: "#64748b",
      fontSize: "12px",
    },

    buttonRow: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
      marginTop: "24px",
    },

    primaryButton: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      padding: "14px 23px",
      background: loading
        ? "#334155"
        : "linear-gradient(135deg, #7c3aed, #4f46e5)",
      color: "#fff",
      border: "1px solid #8b5cf650",
      borderRadius: "12px",
      fontSize: "14px",
      fontWeight: "700",
      cursor: loading ? "not-allowed" : "pointer",
      boxShadow: loading ? "none" : "0 8px 25px #7c3aed30",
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
      fontWeight: "600",
      cursor: "pointer",
    },

    error: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      marginTop: "18px",
      padding: "14px",
      background: "#7f1d1d20",
      border: "1px solid #ef444440",
      borderRadius: "12px",
      color: "#fca5a5",
      fontSize: "13px",
      lineHeight: "1.7",
    },

    resultsHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "25px",
    },

    sectionTitle: {
      fontSize: "20px",
      fontWeight: "750",
      margin: "0 0 8px",
      color: "#f1f5f9",
    },

    sectionSubtitle: {
      color: "#8492a8",
      fontSize: "13px",
      margin: 0,
      lineHeight: "1.6",
    },

    riskCard: {
      padding: "22px",
      borderRadius: "16px",
      border: "1px solid #334155",
      marginBottom: "24px",
    },

    riskHeading: {
      display: "flex",
      alignItems: "center",
      gap: "13px",
      flexWrap: "wrap",
    },

    riskBadge: {
      padding: "7px 13px",
      borderRadius: "30px",
      fontSize: "12px",
      fontWeight: "800",
      letterSpacing: "0.5px",
    },

    statGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "15px",
      marginBottom: "25px",
    },

    statCard: {
      padding: "20px",
      background: "#0b1323",
      border: "1px solid #26334b",
      borderRadius: "15px",
    },

    statLabel: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      color: "#8492a8",
      fontSize: "12px",
      fontWeight: "600",
      marginBottom: "12px",
    },

    statValue: {
      color: "#f8fafc",
      fontSize: "27px",
      fontWeight: "800",
      margin: 0,
    },

    contentSection: {
      padding: "22px",
      background: "#0b1323",
      border: "1px solid #26334b",
      borderRadius: "15px",
      marginBottom: "20px",
    },

    sectionHeader: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "18px",
    },

    sectionHeading: {
      fontSize: "16px",
      fontWeight: "700",
      color: "#e2e8f0",
      margin: 0,
    },

    skillsContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "9px",
    },

    skillBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "7px",
      padding: "9px 13px",
      background: "#7c3aed15",
      border: "1px solid #8b5cf630",
      borderRadius: "9px",
      color: "#c4b5fd",
      fontSize: "13px",
      fontWeight: "600",
    },

    warningItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      padding: "14px",
      background: "#f59e0b0b",
      border: "1px solid #f59e0b25",
      borderRadius: "11px",
      marginBottom: "10px",
      color: "#fcd34d",
      fontSize: "13px",
      lineHeight: "1.7",
    },

    successItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      padding: "14px",
      background: "#10b9810b",
      border: "1px solid #10b98125",
      borderRadius: "11px",
      color: "#6ee7b7",
      fontSize: "13px",
      lineHeight: "1.7",
    },

    summaryText: {
      color: "#cbd5e1",
      fontSize: "14px",
      lineHeight: "1.9",
      margin: 0,
    },

    disclaimer: {
      display: "flex",
      gap: "12px",
      alignItems: "flex-start",
      padding: "16px",
      background: "#172033",
      border: "1px solid #334155",
      borderRadius: "13px",
      color: "#94a3b8",
      fontSize: "12px",
      lineHeight: "1.8",
    },
  };

  const formatSkill = (skill) => {
    if (typeof skill === "string") return skill;
    return skill?.name || skill?.skill || "Unknown skill";
  };

  const formatWarning = (warning) => {
    if (typeof warning === "string") return warning;
    return warning?.phrase || warning?.keyword || warning?.message || "Warning indicator";
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HERO */}
        <div>
          <div style={styles.topLabel}>
            <Sparkles size={14} />
            GIGNOVA AI • INTELLIGENCE TOOL
          </div>

          <h1 style={styles.heading}>AI Job Scanner</h1>

          <p style={styles.subtitle}>
            Analyze job descriptions with intelligent skill detection and
            suspicious indicator screening. Evaluate job information before
            proceeding with an opportunity.
          </p>
        </div>

        {/* INPUT CARD */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.iconBox}>
              <ScanSearch size={23} />
            </div>

            <div>
              <h2 style={styles.cardTitle}>Job Description Analysis</h2>
              <p style={styles.cardSubtitle}>
                Paste the complete job listing for analysis
              </p>
            </div>
          </div>

          <label style={styles.label}>Job Description</label>

          <textarea
            style={styles.textarea}
            placeholder={`Paste your job description here...\n\nExample:\nWe are hiring a Full Stack Developer...\nRequired skills: React, Python, SQL...\nSalary, experience and responsibilities...`}
            value={jobDescription}
            onChange={(e) => {
              setJobDescription(e.target.value);
              setError("");
            }}
            disabled={loading}
            onFocus={(e) => {
              e.target.style.borderColor = "#8b5cf6";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#334155";
            }}
          />

          <div style={styles.inputFooter}>
            <span>
              <FileText size={13} style={{ verticalAlign: "middle" }} />{" "}
              {wordCount} words
            </span>

            <span>
              {jobDescription.length} characters
            </span>
          </div>

          <div style={styles.buttonRow}>
            <button
              style={styles.primaryButton}
              onClick={scanJob}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="job-scanner-loader" />
                  Analyzing Job...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Analyze Job Description
                </>
              )}
            </button>

            <button
              style={styles.secondaryButton}
              onClick={resetScanner}
              disabled={loading}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          {error && (
            <div style={styles.error}>
              <AlertTriangle size={18} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* RESULTS */}
        {result && (
          <div style={styles.card}>
            <div style={styles.resultsHeader}>
              <div>
                <h2 style={styles.sectionTitle}>Analysis Report</h2>
                <p style={styles.sectionSubtitle}>
                  Job description screening completed
                </p>
              </div>

              <div style={styles.topLabel}>
                <Activity size={14} />
                SCAN COMPLETED
              </div>
            </div>

            {/* RISK OVERVIEW */}
            <div
              style={{
                ...styles.riskCard,
                background: getRiskBackground(
                  result.risk ||
                    (result.suspicious.length > 0 ? "MEDIUM" : "LOW")
                ),
                borderColor: `${getRiskColor(
                  result.risk ||
                    (result.suspicious.length > 0 ? "MEDIUM" : "LOW")
                )}35`,
              }}
            >
              <div style={styles.riskHeading}>
                {result.suspicious.length > 0 ? (
                  <ShieldAlert
                    size={30}
                    color={getRiskColor(
                      result.risk ||
                        (result.suspicious.length > 0 ? "MEDIUM" : "LOW")
                    )}
                  />
                ) : (
                  <ShieldCheck
                    size={30}
                    color={getRiskColor(result.risk || "LOW")}
                  />
                )}

                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      color: "#94a3b8",
                      fontSize: "12px",
                      margin: "0 0 7px",
                    }}
                  >
                    JOB RISK ASSESSMENT
                  </p>

                  <h3
                    style={{
                      color: getRiskColor(
                        result.risk ||
                          (result.suspicious.length > 0 ? "MEDIUM" : "LOW")
                      ),
                      fontSize: "22px",
                      fontWeight: "800",
                      margin: 0,
                    }}
                  >
                    {String(
                      result.risk ||
                        (result.suspicious.length > 0 ? "MEDIUM" : "LOW")
                    ).toUpperCase()}{" "}
                    RISK
                  </h3>
                </div>

                <span
                  style={{
                    ...styles.riskBadge,
                    color: getRiskColor(result.risk || "LOW"),
                    background: getRiskBackground(result.risk || "LOW"),
                    border: `1px solid ${getRiskColor(result.risk || "LOW")}35`,
                  }}
                >
                  {result.suspicious.length > 0
                    ? "REVIEW REQUIRED"
                    : "NO LISTED FLAGS"}
                </span>
              </div>
            </div>

            {/* STATISTICS */}
            <div style={styles.statGrid}>
              <div style={styles.statCard}>
                <div style={styles.statLabel}>
                  <FileText size={15} color="#a78bfa" />
                  Total Words
                </div>
                <p style={styles.statValue}>{result.wordCount}</p>
              </div>

              <div style={styles.statCard}>
                <div style={styles.statLabel}>
                  <BadgeCheck size={15} color="#34d399" />
                  Skills Identified
                </div>
                <p style={styles.statValue}>{result.skills.length}</p>
              </div>

              <div style={styles.statCard}>
                <div style={styles.statLabel}>
                  <AlertTriangle size={15} color="#fbbf24" />
                  Warning Indicators
                </div>
                <p style={styles.statValue}>{result.suspicious.length}</p>
              </div>

              {result.score !== null && result.score !== undefined && (
                <div style={styles.statCard}>
                  <div style={styles.statLabel}>
                    <Activity size={15} color="#38bdf8" />
                    Risk Score
                  </div>
                  <p style={styles.statValue}>{result.score}/100</p>
                </div>
              )}
            </div>

            {/* AI SUMMARY */}
            {result.summary && (
              <div style={styles.contentSection}>
                <div style={styles.sectionHeader}>
                  <Sparkles size={19} color="#a78bfa" />
                  <h3 style={styles.sectionHeading}>AI Job Summary</h3>
                </div>

                <p style={styles.summaryText}>{String(result.summary)}</p>
              </div>
            )}

            {/* SKILLS */}
            <div style={styles.contentSection}>
              <div style={styles.sectionHeader}>
                <BadgeCheck size={19} color="#34d399" />
                <h3 style={styles.sectionHeading}>Identified Skills</h3>
              </div>

              {result.skills.length > 0 ? (
                <div style={styles.skillsContainer}>
                  {result.skills.map((skill, index) => (
                    <span key={index} style={styles.skillBadge}>
                      <CheckCircle2 size={14} />
                      {formatSkill(skill)}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={styles.sectionSubtitle}>
                  No matching skills identified in the provided description.
                </p>
              )}
            </div>

            {/* WARNING INDICATORS */}
            <div style={styles.contentSection}>
              <div style={styles.sectionHeader}>
                <AlertTriangle size={19} color="#fbbf24" />
                <h3 style={styles.sectionHeading}>
                  Potential Warning Indicators
                </h3>
              </div>

              {result.suspicious.length > 0 ? (
                result.suspicious.map((warning, index) => (
                  <div key={index} style={styles.warningItem}>
                    <AlertTriangle
                      size={17}
                      style={{ flexShrink: 0, marginTop: "2px" }}
                    />
                    <div>
                      <strong>Potential indicator detected</strong>
                      <div>{formatWarning(warning)}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div style={styles.successItem}>
                  <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                  <div>
                    <strong>No listed warning phrases detected.</strong>
                    <div>
                      This result does not guarantee that the job offer or
                      employer is legitimate.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* BACKEND MESSAGE */}
            {result.message && (
              <div style={styles.contentSection}>
                <div style={styles.sectionHeader}>
                  <Sparkles size={18} color="#a78bfa" />
                  <h3 style={styles.sectionHeading}>Analysis Message</h3>
                </div>

                <p style={styles.summaryText}>{String(result.message)}</p>
              </div>
            )}

            {/* DISCLAIMER */}
            <div style={styles.disclaimer}>
              <ShieldCheck
                size={20}
                color="#94a3b8"
                style={{ flexShrink: 0 }}
              />

              <div>
                <strong style={{ color: "#cbd5e1" }}>
                  Security Disclaimer
                </strong>
                <p style={{ margin: "5px 0 0" }}>
                  This tool identifies potential indicators based on the
                  available screening logic. Results are not a guarantee of
                  legitimacy or fraud. Verify the employer, official company
                  website, contact details, contract, and payment terms
                  independently. Never pay upfront registration fees to secure
                  a job.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!result && !loading && (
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
              <BriefcaseBusiness size={27} color="#a78bfa" />
            </div>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "15px",
                fontWeight: "600",
                margin: "0 0 8px",
              }}
            >
              Ready to Analyze
            </p>

            <p style={{ fontSize: "13px", lineHeight: "1.7", margin: 0 }}>
              Enter a job description above to generate your security analysis
              report.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default JobScanner;
