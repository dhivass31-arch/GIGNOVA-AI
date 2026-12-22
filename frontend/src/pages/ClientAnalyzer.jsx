import { useState } from "react";
import { analyzeClient } from "../services/api";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  UserRound,
  CreditCard,
  CheckCircle2,
  XCircle,
  Info,
  Sparkles,
  FileText,
  Lightbulb,
  MessageCircle,
  RefreshCw,
  LockKeyhole,
  CircleHelp,
  BadgeCheck,
  Shield,
} from "lucide-react";

const COLORS = {
  LOW: "#34d399",
  MEDIUM: "#fbbf24",
  HIGH: "#fb7185",
  CRITICAL: "#ef4444",
  UNKNOWN: "#94a3b8",
  PURPLE: "#a78bfa",
  BLUE: "#60a5fa",
};

const styles = {
  page: {
    maxWidth: "1150px",
    margin: "0 auto",
    padding: "40px 20px 80px",
    color: "#f8fafc",
    minHeight: "75vh",
  },

  card: {
    background: "linear-gradient(145deg, #111c30, #0b1424)",
    border: "1px solid #26354d",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 18px 45px rgba(0,0,0,0.16)",
  },

  resultCard: {
    background: "linear-gradient(145deg, #111c30, #0b1424)",
    border: "1px solid #26354d",
    borderRadius: "18px",
    padding: "22px",
    minWidth: 0,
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
    padding: "15px",
    background: "#080f1d",
    border: "1px solid #334155",
    borderRadius: "12px",
    color: "#f8fafc",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
  },

  button: {
    width: "100%",
    padding: "16px",
    border: "1px solid #8b5cf640",
    borderRadius: "13px",
    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
    color: "white",
    fontSize: "14px",
    fontWeight: "800",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },
};

function getArray(value) {
  return Array.isArray(value) ? value : [];
}

function getRiskLevel(result) {
  const level = String(
    result?.risk_level || result?.risk || ""
  ).toUpperCase();

  if (["LOW", "MEDIUM", "HIGH", "CRITICAL"].includes(level)) {
    return level;
  }

  const score = Number(result?.risk_score);

  if (Number.isFinite(score)) {
    if (score >= 80) return "CRITICAL";
    if (score >= 60) return "HIGH";
    if (score >= 35) return "MEDIUM";
    return "LOW";
  }

  return "UNKNOWN";
}

function getRiskColor(level) {
  return COLORS[level] || COLORS.UNKNOWN;
}

function getItemDetails(item) {
  if (item && typeof item === "object") {
    return {
      title: item.title || item.name || "Risk Indicator",
      description: item.description || item.details || "",
      severity: String(item.severity || "").toUpperCase(),
    };
  }

  return {
    title: String(item),
    description: "",
    severity: "",
  };
}

function Section({
  title,
  subtitle,
  icon: Icon,
  color,
  items = [],
  emptyText,
}) {
  return (
    <div style={styles.resultCard}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: `${color}15`,
            border: `1px solid ${color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon size={20} color={color} />
        </div>

        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: "800",
              color: "#f1f5f9",
            }}
          >
            {title}
          </h3>

          {subtitle && (
            <p
              style={{
                margin: "5px 0 0",
                fontSize: "12px",
                color: "#64748b",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        <span
          style={{
            marginLeft: "auto",
            background: `${color}15`,
            border: `1px solid ${color}25`,
            color,
            borderRadius: "20px",
            padding: "5px 10px",
            fontSize: "12px",
            fontWeight: "800",
          }}
        >
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div
          style={{
            display: "flex",
            gap: "10px",
            color: "#94a3b8",
            background: "#080f1d",
            border: "1px solid #1e293b",
            padding: "15px",
            borderRadius: "12px",
            fontSize: "13px",
            lineHeight: "1.7",
          }}
        >
          <CheckCircle2
            size={18}
            color={color}
            style={{ flexShrink: 0 }}
          />
          {emptyText}
        </div>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {items.map((item, index) => {
            const details = getItemDetails(item);

            const severityColor =
              details.severity === "CRITICAL" ||
              details.severity === "HIGH"
                ? COLORS.HIGH
                : details.severity === "LOW"
                ? COLORS.LOW
                : COLORS.MEDIUM;

            return (
              <div
                key={`${details.title}-${index}`}
                style={{
                  background: "#080f1d",
                  border: `1px solid ${color}25`,
                  padding: "15px",
                  borderRadius: "12px",
                  overflowWrap: "anywhere",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                  }}
                >
                  <AlertTriangle
                    size={17}
                    color={color}
                    style={{ flexShrink: 0, marginTop: "2px" }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <strong
                        style={{
                          color: "#f1f5f9",
                          fontSize: "14px",
                        }}
                      >
                        {details.title}
                      </strong>

                      {details.severity && (
                        <span
                          style={{
                            color: severityColor,
                            background: `${severityColor}15`,
                            border: `1px solid ${severityColor}30`,
                            padding: "3px 8px",
                            borderRadius: "20px",
                            fontSize: "10px",
                            fontWeight: "800",
                          }}
                        >
                          {details.severity}
                        </span>
                      )}
                    </div>

                    {details.description && (
                      <p
                        style={{
                          color: "#94a3b8",
                          fontSize: "13px",
                          lineHeight: "1.8",
                          margin: "8px 0 0",
                        }}
                      >
                        {details.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TextSection({
  title,
  subtitle,
  icon: Icon,
  color,
  content,
}) {
  if (!content) return null;

  return (
    <div style={styles.resultCard}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: `${color}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon color={color} size={20} />
        </div>

        <div>
          <h3
            style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: "800",
            }}
          >
            {title}
          </h3>

          {subtitle && (
            <p
              style={{
                margin: "5px 0 0",
                color: "#64748b",
                fontSize: "12px",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <p
        style={{
          color: "#cbd5e1",
          fontSize: "14px",
          lineHeight: "1.9",
          margin: 0,
          overflowWrap: "anywhere",
        }}
      >
        {content}
      </p>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "#080f1d",
        border: "1px solid #26354d",
        borderRadius: "12px",
        padding: "15px",
      }}
    >
      <div
        style={{
          color: "#64748b",
          fontSize: "11px",
          fontWeight: "700",
          marginBottom: "8px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          color,
          fontSize: "27px",
          fontWeight: "900",
        }}
      >
        {value}
      </div>
    </div>
  );
}

export default function ClientAnalyzer() {
  const [clientName, setClientName] = useState("");
  const [details, setDetails] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!clientName.trim() || !details.trim()) {
      setError("Please enter client name and client details.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await analyzeClient({
        client_name: clientName.trim(),
        details: details.trim(),
        payment_terms: paymentTerms.trim(),
      });

      const data = response?.data || response;

      if (data?.success === false) {
        throw new Error(data.error || data.message || "Analysis failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Unable to analyze client. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setClientName("");
    setDetails("");
    setPaymentTerms("");
    setResult(null);
    setError("");
  };

  const riskLevel = result ? getRiskLevel(result) : "UNKNOWN";
  const riskColor = getRiskColor(riskLevel);

  const riskScore = result
    ? Math.max(
        0,
        Math.min(
          100,
          Number.isFinite(Number(result.risk_score))
            ? Number(result.risk_score)
            : 0
        )
      )
    : 0;

  const redFlags = getArray(result?.red_flags);
  const positiveSignals = getArray(result?.positive_signals);
  const trustIndicators = getArray(result?.trust_indicators);
  const missingInformation = getArray(result?.missing_information);
  const recommendations = getArray(result?.recommendations);
  const questions = getArray(result?.questions_to_ask_client);
  const suspicious = getArray(result?.suspicious);
  const warnings = getArray(result?.warning_indicators);

  const summary =
    result?.summary ||
    result?.analysis_summary ||
    result?.status ||
    "Analysis completed based on the information provided.";

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={{ marginBottom: "35px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "9px",
            color: COLORS.PURPLE,
            fontSize: "11px",
            fontWeight: "900",
            letterSpacing: "2px",
            marginBottom: "16px",
            background: "#7c3aed12",
            border: "1px solid #7c3aed25",
            padding: "9px 13px",
            borderRadius: "30px",
          }}
        >
          <Sparkles size={16} />
          GIGNOVA AI · CLIENT INTELLIGENCE
        </div>

        <h1
          style={{
            fontSize: "clamp(30px, 5vw, 44px)",
            margin: "0 0 14px",
            fontWeight: "900",
            letterSpacing: "-1.5px",
          }}
        >
          Client{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Trust Analyzer
          </span>
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "15px",
            lineHeight: "1.9",
            maxWidth: "700px",
            margin: 0,
          }}
        >
          AI-powered client risk intelligence. Evaluate payment terms,
          communication, project details, and trust indicators before
          accepting your next freelance project.
        </p>
      </div>

      {/* FEATURES */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px",
          marginBottom: "25px",
        }}
      >
        <div style={featureStyle}>
          <Shield color={COLORS.PURPLE} size={20} />
          <span>Risk Intelligence</span>
        </div>

        <div style={featureStyle}>
          <CreditCard color={COLORS.BLUE} size={20} />
          <span>Payment Safety</span>
        </div>

        <div style={featureStyle}>
          <BadgeCheck color={COLORS.LOW} size={20} />
          <span>Trust Indicators</span>
        </div>
      </div>

      {/* FORM */}
      <div style={styles.card}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "13px",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              background: "#7c3aed20",
              border: "1px solid #7c3aed35",
              padding: "12px",
              borderRadius: "13px",
            }}
          >
            <UserRound color={COLORS.PURPLE} size={23} />
          </div>

          <div>
            <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "800" }}>
              Client Information
            </h2>

            <p
              style={{
                margin: "5px 0 0",
                color: "#64748b",
                fontSize: "12px",
              }}
            >
              Provide client details for AI risk assessment
            </p>
          </div>
        </div>

        <label style={styles.label}>Client / Company Name *</label>

        <input
          style={styles.input}
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Enter client or company name"
          disabled={loading}
        />

        <label style={styles.label}>Client Profile / Messages *</label>

        <textarea
          style={{
            ...styles.input,
            minHeight: "180px",
            resize: "vertical",
            lineHeight: "1.8",
          }}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Paste client profile, project description, messages, company details, or communication history..."
          disabled={loading}
        />

        <div
          style={{
            textAlign: "right",
            color: "#64748b",
            fontSize: "11px",
            marginTop: "7px",
          }}
        >
          {details.length} characters
        </div>

        <label style={styles.label}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <CreditCard size={17} color={COLORS.PURPLE} />
            Payment Terms
          </span>
        </label>

        <textarea
          style={{
            ...styles.input,
            minHeight: "105px",
            resize: "vertical",
            lineHeight: "1.8",
          }}
          value={paymentTerms}
          onChange={(e) => setPaymentTerms(e.target.value)}
          placeholder="Example: 50% advance payment, 50% after delivery. Bank transfer. No registration fee..."
          disabled={loading}
        />

        {error && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "rgba(239,68,68,0.10)",
              border: "1px solid #7f1d1d",
              borderRadius: "12px",
              color: "#fca5a5",
              display: "flex",
              gap: "10px",
              fontSize: "13px",
              lineHeight: "1.7",
            }}
          >
            <XCircle size={18} style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        <button
          onClick={analyze}
          disabled={loading}
          style={{
            ...styles.button,
            marginTop: "25px",
            background: loading ? "#475569" : styles.button.background,
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? (
            <RefreshCw size={18} />
          ) : (
            <Sparkles size={18} />
          )}

          {loading ? "AI Analyzing Client..." : "Generate AI Risk Analysis"}
        </button>

        <p
          style={{
            color: "#64748b",
            fontSize: "11px",
            textAlign: "center",
            lineHeight: "1.7",
            margin: "15px 0 0",
          }}
        >
          <LockKeyhole size={12} style={{ verticalAlign: "middle" }} />{" "}
          Analysis is based on the information you provide. No independent
          identity verification is performed.
        </p>
      </div>

      {/* RESULTS */}
      {result && (
        <div style={{ marginTop: "40px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "22px",
            }}
          >
            <div>
              <div
                style={{
                  color: COLORS.PURPLE,
                  fontSize: "11px",
                  fontWeight: "900",
                  letterSpacing: "2px",
                  marginBottom: "9px",
                }}
              >
                <FileText size={14} /> AI INTELLIGENCE REPORT
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: "clamp(24px, 4vw, 30px)",
                  fontWeight: "900",
                }}
              >
                Analysis Results
              </h2>
            </div>

            <button
              onClick={reset}
              style={{
                background: "#111c30",
                border: "1px solid #334155",
                color: "#cbd5e1",
                padding: "11px 15px",
                borderRadius: "11px",
                fontSize: "12px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <RefreshCw size={15} />
              New Analysis
            </button>
          </div>

          {/* SCORE AND PROFILE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "18px",
            }}
          >
            {/* SCORE */}
            <div
              style={{
                ...styles.card,
                background: `linear-gradient(145deg, ${riskColor}12, #0b1424)`,
                border: `1px solid ${riskColor}35`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <ShieldAlert color={riskColor} size={21} />
                <h3 style={{ margin: 0, fontSize: "16px" }}>
                  Client Risk Score
                </h3>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: "15px 0 25px",
                }}
              >
                <div
                  style={{
                    width: "175px",
                    height: "175px",
                    borderRadius: "50%",
                    background: `conic-gradient(${riskColor} ${riskScore * 3.6}deg, #26354d 0deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "145px",
                      height: "145px",
                      borderRadius: "50%",
                      background: "#0b1424",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "43px",
                        fontWeight: "900",
                        color: riskColor,
                      }}
                    >
                      {riskScore}
                    </div>

                    <div
                      style={{
                        fontSize: "11px",
                        color: "#64748b",
                        fontWeight: "800",
                      }}
                    >
                      OUT OF 100
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  textAlign: "center",
                  background: `${riskColor}15`,
                  border: `1px solid ${riskColor}30`,
                  color: riskColor,
                  padding: "12px",
                  borderRadius: "12px",
                  fontWeight: "900",
                  fontSize: "14px",
                }}
              >
                {riskLevel === "UNKNOWN"
                  ? "REVIEW RECOMMENDED"
                  : `${riskLevel} RISK`}
              </div>

              <p
                style={{
                  textAlign: "center",
                  color: "#94a3b8",
                  fontSize: "12px",
                  lineHeight: "1.7",
                  margin: "15px 0 0",
                }}
              >
                AI-generated risk estimate. A lower score does not guarantee
                that a client is genuine.
              </p>
            </div>

            {/* CLIENT PROFILE */}
            <div style={styles.card}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "22px",
                }}
              >
                <UserRound color={COLORS.PURPLE} size={28} />

                <div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#64748b",
                      fontWeight: "900",
                      marginBottom: "6px",
                    }}
                  >
                    CLIENT PROFILE
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontSize: "21px",
                      fontWeight: "900",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {result.client_name || clientName}
                  </h3>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "12px",
                }}
              >
                <StatCard
                  title="Red Flags"
                  value={redFlags.length}
                  color={COLORS.HIGH}
                />

                <StatCard
                  title="Positive Signals"
                  value={positiveSignals.length}
                  color={COLORS.LOW}
                />

                <StatCard
                  title="Missing Details"
                  value={missingInformation.length}
                  color={COLORS.MEDIUM}
                />

                <StatCard
                  title="Recommendations"
                  value={recommendations.length}
                  color={COLORS.PURPLE}
                />
              </div>

              <div
                style={{
                  marginTop: "18px",
                  padding: "14px",
                  background: "#080f1d",
                  border: "1px solid #26354d",
                  borderRadius: "12px",
                }}
              >
                <div
                  style={{
                    color: "#64748b",
                    fontSize: "10px",
                    fontWeight: "900",
                    marginBottom: "8px",
                  }}
                >
                  AI VERDICT
                </div>

                <p
                  style={{
                    color: riskColor,
                    fontSize: "14px",
                    fontWeight: "800",
                    margin: 0,
                    lineHeight: "1.7",
                  }}
                >
                  {result.verdict || result.status || "Review recommended"}
                </p>
              </div>
            </div>
          </div>

          {/* SUMMARY */}
          <div style={{ marginTop: "20px" }}>
            <TextSection
              title="AI Analysis Summary"
              subtitle="Overall client assessment"
              icon={Sparkles}
              color={COLORS.PURPLE}
              content={summary}
            />
          </div>

          {/* PAYMENT */}
          <div style={{ marginTop: "20px" }}>
            <TextSection
              title="Payment Safety Analysis"
              subtitle="AI assessment of payment terms"
              icon={CreditCard}
              color={COLORS.BLUE}
              content={result.payment_safety}
            />
          </div>

          {/* TRUST AND RED FLAGS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            <Section
              title="Trust Indicators"
              subtitle="Signals that may support credibility"
              icon={ShieldCheck}
              color={COLORS.LOW}
              items={trustIndicators}
              emptyText="No specific trust indicators were identified."
            />

            <Section
              title="Red Flags"
              subtitle="Potential risk factors detected by AI"
              icon={ShieldAlert}
              color={COLORS.HIGH}
              items={redFlags}
              emptyText="No specific red flags were identified. This does not guarantee legitimacy."
            />
          </div>

          {/* POSITIVE AND MISSING */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            <Section
              title="Positive Signals"
              subtitle="Potentially favorable details"
              icon={CheckCircle2}
              color={COLORS.LOW}
              items={positiveSignals}
              emptyText="No explicit positive signals were identified."
            />

            <Section
              title="Missing Information"
              subtitle="Details worth clarifying"
              icon={CircleHelp}
              color={COLORS.MEDIUM}
              items={missingInformation}
              emptyText="No additional missing details were identified."
            />
          </div>

          {/* RECOMMENDATIONS */}
          <div style={{ marginTop: "20px" }}>
            <Section
              title="Smart Recommendations"
              subtitle="Actionable steps to protect your freelance work"
              icon={Lightbulb}
              color={COLORS.PURPLE}
              items={recommendations}
              emptyText="Review the project and payment terms carefully."
            />
          </div>

          {/* QUESTIONS */}
          <div style={{ marginTop: "20px" }}>
            <Section
              title="Questions to Ask the Client"
              subtitle="Clarify these points before accepting the project"
              icon={MessageCircle}
              color={COLORS.BLUE}
              items={questions}
              emptyText="Ask for a written agreement, payment schedule, and scope confirmation."
            />
          </div>

          {/* PAYMENT RECOMMENDATION */}
          <div style={{ marginTop: "20px" }}>
            <TextSection
              title="Recommended Payment Strategy"
              subtitle="Suggested freelancer protection approach"
              icon={LockKeyhole}
              color={COLORS.LOW}
              content={result.payment_recommendation}
            />
          </div>

          {/* LEGACY RESULTS */}
          {(suspicious.length > 0 || warnings.length > 0) && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "18px",
                marginTop: "20px",
              }}
            >
              <Section
                title="Suspicious Indicators"
                subtitle="Keyword-based warning matches"
                icon={XCircle}
                color={COLORS.HIGH}
                items={suspicious}
                emptyText="No suspicious indicators detected."
              />

              <Section
                title="Warning Indicators"
                subtitle="Additional warning phrases"
                icon={AlertTriangle}
                color={COLORS.MEDIUM}
                items={warnings}
                emptyText="No warning indicators detected."
              />
            </div>
          )}

          {/* DISCLAIMER */}
          <div
            style={{
              marginTop: "22px",
              padding: "20px",
              border: "1px solid #26354d",
              borderRadius: "15px",
              background: "#0b1424",
              display: "flex",
              gap: "13px",
              alignItems: "flex-start",
            }}
          >
            <Info
              size={20}
              color="#94a3b8"
              style={{ flexShrink: 0 }}
            />

            <div>
              <h4
                style={{
                  color: "#cbd5e1",
                  margin: "0 0 8px",
                  fontSize: "13px",
                  fontWeight: "800",
                }}
              >
                Important Disclaimer
              </h4>

              <p
                style={{
                  color: "#64748b",
                  fontSize: "12px",
                  lineHeight: "1.9",
                  margin: 0,
                }}
              >
                {result.disclaimer ||
                  "This AI-generated report is based only on the client information submitted."}
                {" "}
                GIGNOVA AI does not independently verify client identity,
                company registration, payment history, or project authenticity.
                A low risk score does not guarantee that a client is genuine.
                Verify important details independently before starting paid work.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const featureStyle = {
  background: "#0b1424",
  border: "1px solid #26354d",
  padding: "15px",
  borderRadius: "14px",
  display: "flex",
  alignItems: "center",
  gap: "11px",
  color: "#cbd5e1",
  fontSize: "12px",
  fontWeight: "700",
};