import { useState } from "react";
import {
  IndianRupee,
  Calculator,
  TrendingUp,
  LoaderCircle,
  AlertCircle,
  BriefcaseBusiness,
  Clock3,
  Sparkles,
  CheckCircle2,
  Gauge,
  Wallet,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import { getPricing } from "../services/api";

const SKILLS = [
  "Web Development",
  "UI/UX Design",
  "Cybersecurity",
  "Content Writing",
  "Data Analysis",
  "Video Editing",
  "Digital Forensics",
  "Python Development",
];

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Expert"];
const COMPLEXITY_LEVELS = ["Low", "Medium", "High"];

const formatCurrency = (value) => {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) return "N/A";

  return `₹${numericValue.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
};

const formatLabel = (key) =>
  key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const formatValue = (value) => {
  if (value === null || value === undefined) return "N/A";

  if (typeof value === "boolean") return value ? "Yes" : "No";

  if (Array.isArray(value)) {
    return value.map((item) => formatValue(item)).join(", ");
  }

  if (typeof value === "object") {
    return Object.entries(value)
      .map(([key, val]) => `${formatLabel(key)}: ${formatValue(val)}`)
      .join(" · ");
  }

  return String(value);
};

const getPriceEntry = (entries) => {
  const priceKeys = [
    "estimated_price",
    "recommended_price",
    "total_price",
    "project_price",
    "final_price",
    "estimate",
    "price",
    "total",
  ];

  return entries.find(([key]) => priceKeys.includes(key.toLowerCase()));
};

function Field({ label, children }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          color: "#cbd5e1",
          fontSize: "13px",
          fontWeight: 600,
          marginBottom: "10px",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, accent = "#a78bfa" }) {
  return (
    <div
      style={{
        background: "#0b1424",
        border: "1px solid #26354d",
        borderRadius: "15px",
        padding: "20px",
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "9px",
          color: accent,
          marginBottom: "13px",
        }}
      >
        <Icon size={18} />
        <span
          style={{
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "1px",
          }}
        >
          {label.toUpperCase()}
        </span>
      </div>

      <div
        style={{
          color: "#f8fafc",
          fontSize: "20px",
          fontWeight: 800,
          overflowWrap: "anywhere",
          lineHeight: 1.5,
        }}
      >
        {value}
      </div>
    </div>
  );
}

export default function Pricing() {
  const [skill, setSkill] = useState("Web Development");
  const [experience, setExperience] = useState("Intermediate");
  const [hours, setHours] = useState(20);
  const [rate, setRate] = useState(500);
  const [complexity, setComplexity] = useState("Medium");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = hours * rate;

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 15px",
    background: "#080f1d",
    border: "1px solid #334155",
    borderRadius: "11px",
    color: "#f8fafc",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
    transition: "border 0.2s ease",
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
  };

  const cardStyle = {
    background: "linear-gradient(145deg, #111c30, #0c1526)",
    border: "1px solid #26354d",
    borderRadius: "20px",
    padding: "clamp(18px, 4vw, 28px)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
  };

  const analyzePricing = async () => {
    if (
      !skill ||
      !experience ||
      !complexity ||
      !Number.isFinite(hours) ||
      !Number.isFinite(rate) ||
      hours <= 0 ||
      rate <= 0
    ) {
      setError("Please enter valid pricing details.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await getPricing({
        skill,
        experience,
        hours,
        hourly_rate: rate,
        complexity,
      });

      const pricingData = response?.data ?? response;

      if (
        !pricingData ||
        typeof pricingData !== "object" ||
        pricingData.error
      ) {
        throw new Error(
          pricingData?.error ||
            pricingData?.message ||
            "Invalid pricing response from backend."
        );
      }

      setResult(pricingData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Unable to calculate pricing. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetCalculator = () => {
    setSkill("Web Development");
    setExperience("Intermediate");
    setHours(20);
    setRate(500);
    setComplexity("Medium");
    setResult(null);
    setError("");
  };

  const resultEntries =
    result && typeof result === "object"
      ? Object.entries(result).filter(
          ([key, value]) =>
            !["success", "message", "disclaimer"].includes(
              key.toLowerCase()
            ) &&
            value !== null &&
            value !== undefined
        )
      : [];

  const priceEntry = getPriceEntry(resultEntries);

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "clamp(25px, 5vw, 55px) 20px 80px",
        color: "#f8fafc",
        minHeight: "75vh",
      }}
    >
      {/* HEADER */}
      <header style={{ marginBottom: "32px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#a78bfa",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "2px",
            marginBottom: "14px",
            background: "#7c3aed15",
            border: "1px solid #7c3aed30",
            padding: "8px 12px",
            borderRadius: "30px",
          }}
        >
          <Sparkles size={15} />
          GIGNOVA AI · PRICING INTELLIGENCE
        </div>

        <h1
          style={{
            fontSize: "clamp(30px, 5vw, 45px)",
            margin: "0 0 13px",
            fontWeight: 850,
            letterSpacing: "-1.5px",
            lineHeight: 1.2,
          }}
        >
          Freelance{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #a78bfa, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Rate Calculator
          </span>
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "15px",
            lineHeight: 1.8,
            maxWidth: "720px",
            margin: 0,
          }}
        >
          Calculate a professional project estimate using your skill,
          experience, hourly rate, workload, and project complexity.
        </p>
      </header>

      {/* INPUT PANEL */}
      <section style={cardStyle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "13px",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              padding: "12px",
              background: "#7c3aed20",
              border: "1px solid #7c3aed30",
              borderRadius: "13px",
            }}
          >
            <BriefcaseBusiness color="#a78bfa" size={23} />
          </div>

          <div>
            <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 800 }}>
              Project Configuration
            </h2>
            <p
              style={{
                color: "#64748b",
                fontSize: "12px",
                margin: "5px 0 0",
              }}
            >
              Define the parameters of your freelance project
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
            gap: "22px",
          }}
        >
          <Field label="Skill Category">
            <select
              style={selectStyle}
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            >
              {SKILLS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field label="Experience Level">
            <select
              style={selectStyle}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              {EXPERIENCE_LEVELS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field label="Project Complexity">
            <select
              style={selectStyle}
              value={complexity}
              onChange={(e) => setComplexity(e.target.value)}
            >
              {COMPLEXITY_LEVELS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field label="Hourly Rate (INR)">
            <div style={{ position: "relative" }}>
              <IndianRupee
                size={17}
                color="#94a3b8"
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
              <input
                style={{ ...inputStyle, paddingLeft: "38px" }}
                type="number"
                min="1"
                max="1000000"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
            </div>
          </Field>
        </div>

        {/* HOURS SLIDER */}
        <div style={{ marginTop: "30px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                color: "#cbd5e1",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              <Clock3 size={17} color="#a78bfa" />
              Estimated Working Hours
            </div>

            <div
              style={{
                background: "#7c3aed20",
                border: "1px solid #7c3aed40",
                borderRadius: "10px",
                padding: "8px 13px",
                color: "#c4b5fd",
                fontWeight: 800,
                fontSize: "13px",
              }}
            >
              {hours} Hours
            </div>
          </div>

          <input
            type="range"
            min="1"
            max="200"
            step="1"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            style={{
              width: "100%",
              accentColor: "#8b5cf6",
              cursor: "pointer",
              margin: "10px 0",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#64748b",
              fontSize: "11px",
            }}
          >
            <span>1 Hour</span>
            <span>200 Hours</span>
          </div>
        </div>

        {/* BASE PROJECT VALUE */}
        <div
          style={{
            marginTop: "28px",
            background: "linear-gradient(135deg, #171033, #101b32)",
            border: "1px solid #6d28d940",
            borderRadius: "16px",
            padding: "clamp(20px, 4vw, 26px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#a78bfa",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "1.5px",
            }}
          >
            <Wallet size={18} />
            BASE PROJECT VALUE
          </div>

          <h2
            style={{
              fontSize: "clamp(30px, 5vw, 42px)",
              color: "#c4b5fd",
              margin: "13px 0",
              fontWeight: 850,
              overflowWrap: "anywhere",
            }}
          >
            {formatCurrency(total)}
          </h2>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            {skill} · {experience} · {hours} hours · {complexity} complexity
          </p>

          <div
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "center",
              color: "#64748b",
              fontSize: "12px",
              marginTop: "15px",
            }}
          >
            <ShieldCheck size={15} color="#818cf8" />
            Base calculation: hourly rate × estimated hours
          </div>
        </div>

        {/* ACTIONS */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "25px",
          }}
        >
          <button
            onClick={analyzePricing}
            disabled={loading || rate <= 0 || hours <= 0}
            style={{
              flex: "1 1 230px",
              padding: "16px 20px",
              border: "none",
              borderRadius: "12px",
              background: loading
                ? "#475569"
                : "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: "white",
              fontSize: "14px",
              fontWeight: 800,
              cursor: loading ? "wait" : "pointer",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 8px 25px rgba(124,58,237,0.2)",
              opacity: rate <= 0 || hours <= 0 ? 0.6 : 1,
            }}
          >
            {loading ? (
              <>
                <LoaderCircle size={18} />
                Analyzing Pricing...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze Project Pricing
                <TrendingUp size={18} />
              </>
            )}
          </button>

          <button
            onClick={resetCalculator}
            disabled={loading}
            style={{
              padding: "15px 18px",
              border: "1px solid #334155",
              borderRadius: "12px",
              background: "#0b1424",
              color: "#cbd5e1",
              fontSize: "13px",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>
      </section>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          style={{
            ...cardStyle,
            marginTop: "22px",
            background: "#2a1119",
            border: "1px solid #7f1d1d",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              color: "#fca5a5",
            }}
          >
            <AlertCircle size={22} />
            <h3 style={{ margin: 0, fontSize: "17px" }}>Pricing Error</h3>
          </div>

          <p
            style={{
              color: "#fecaca",
              lineHeight: 1.7,
              fontSize: "14px",
              marginBottom: 0,
            }}
          >
            {error}
          </p>
        </div>
      )}

      {/* PRICING RESULTS */}
      {result && (
        <section style={{ marginTop: "35px" }}>
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                color: "#a78bfa",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "2px",
                marginBottom: "9px",
              }}
            >
              AI-POWERED ESTIMATION
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: "clamp(23px, 4vw, 28px)",
                fontWeight: 800,
              }}
            >
              Project Pricing Analysis
            </h2>

            <p
              style={{
                color: "#64748b",
                fontSize: "13px",
                marginTop: "8px",
              }}
            >
              Pricing results based on your project configuration
            </p>
          </div>

          {/* MAIN PRICE */}
          <div
            style={{
              background: "linear-gradient(135deg, #171033, #101b32)",
              border: "1px solid #6d28d950",
              borderRadius: "20px",
              padding: "clamp(20px, 4vw, 30px)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#a78bfa",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "1px",
              }}
            >
              <IndianRupee size={21} />
              ESTIMATED PROJECT PRICE
            </div>

            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 45px)",
                color: "#c4b5fd",
                margin: "15px 0",
                fontWeight: 850,
                overflowWrap: "anywhere",
              }}
            >
              {priceEntry
                ? formatValue(priceEntry[1])
                : formatCurrency(total)}
            </h2>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "14px",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {skill} · {experience} · {complexity} complexity
            </p>
          </div>

          {/* API RESPONSE DETAILS */}
          {resultEntries.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "16px",
                marginTop: "20px",
              }}
            >
              {resultEntries
                .filter(([key]) => !priceEntry || key !== priceEntry[0])
                .map(([key, value]) => (
                  <MetricCard
                    key={key}
                    icon={Gauge}
                    label={formatLabel(key)}
                    value={formatValue(value)}
                  />
                ))}
            </div>
          )}

          {/* PROJECT SUMMARY */}
          <div style={{ ...cardStyle, marginTop: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <CheckCircle2 color="#4ade80" size={22} />

              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 800 }}>
                Project Summary
              </h3>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 170px), 1fr))",
                gap: "14px",
              }}
            >
              <MetricCard icon={BriefcaseBusiness} label="Skill" value={skill} />
              <MetricCard icon={TrendingUp} label="Experience" value={experience} />
              <MetricCard icon={Gauge} label="Complexity" value={complexity} />
              <MetricCard icon={Clock3} label="Hours" value={`${hours} Hours`} />
              <MetricCard
                icon={IndianRupee}
                label="Hourly Rate"
                value={formatCurrency(rate)}
              />
              <MetricCard
                icon={Wallet}
                label="Base Project Value"
                value={formatCurrency(total)}
                accent="#4ade80"
              />
            </div>
          </div>

          {/* DISCLAIMER */}
          <div
            style={{
              marginTop: "20px",
              padding: "18px",
              background: "#0b1424",
              border: "1px solid #26354d",
              borderRadius: "12px",
              display: "flex",
              gap: "12px",
              alignItems: "flex-start",
            }}
          >
            <ShieldCheck
              size={19}
              color="#818cf8"
              style={{ flexShrink: 0, marginTop: "2px" }}
            />

            <p
              style={{
                color: "#94a3b8",
                fontSize: "12px",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Pricing is an estimate based on the submitted project details.
              Final pricing should account for market rates, project scope,
              revisions, deadlines, taxes, and client budget. AI-generated
              estimates should be reviewed before sending a quotation.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}