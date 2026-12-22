
export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div>
        <strong>GIGNOVA AI</strong>
        <p style={styles.text}>
          Your Freelance Career. Powered by Intelligence.
        </p>
      </div>

      <p style={styles.text}>
        © 2026 GIGNOVA AI. All rights reserved.
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    padding: "30px 6%",
    borderTop: "1px solid #ffffff0d",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px"
  },
  text: {
    color: "#64748b",
    fontSize: "12px",
    marginTop: "8px"
  }
};
