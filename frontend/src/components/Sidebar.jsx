
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Calculator,
  FileText,
  Sparkles,
  Settings,
  LogOut
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "AI Assistant", path: "/chatbot", icon: MessageSquare },
  { name: "Job Scanner", path: "/job-scanner", icon: ShieldCheck },
  { name: "Client Analyzer", path: "/client-analyzer", icon: UserCheck },
  { name: "Smart Pricing", path: "/pricing", icon: Calculator },
  { name: "Proposal AI", path: "/proposal", icon: FileText }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside style={styles.sidebar}>
      <Link to="/" style={styles.logo}>
        <Sparkles size={22} color="#a78bfa" />
        GIGNOVA AI
      </Link>

      <p style={styles.label}>WORKSPACE</p>

      {menu.map((item) => {
        const Icon = item.icon;
        const active = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...styles.item,
              ...(active ? styles.active : {})
            }}
          >
            <Icon size={18} />
            {item.name}
          </Link>
        );
      })}

      <div style={styles.bottom}>
        <Link to="/login" style={styles.item}>
          <Settings size={18} /> Settings
        </Link>
        <Link to="/" style={styles.item}>
          <LogOut size={18} /> Back to Home
        </Link>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#0c101d",
    borderRight: "1px solid #ffffff0d",
    padding: "28px 18px",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "18px",
    fontWeight: 800,
    marginBottom: "42px",
    paddingLeft: "10px"
  },
  label: {
    color: "#64748b",
    fontSize: "10px",
    letterSpacing: "2px",
    fontWeight: 700,
    margin: "0 0 16px 10px"
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "13px 14px",
    borderRadius: "10px",
    color: "#94a3b8",
    fontSize: "13px",
    marginBottom: "6px"
  },
  active: {
    background: "#8b5cf620",
    color: "#c4b5fd",
    border: "1px solid #8b5cf630"
  },
  bottom: {
    marginTop: "auto",
    paddingTop: "30px"
  }
};
