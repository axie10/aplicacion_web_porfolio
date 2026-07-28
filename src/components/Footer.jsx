import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--surface-border)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
        © {new Date().getFullYear()} {profile.name} — Built with React &amp;
        Three.js
      </p>
    </footer>
  );
}
