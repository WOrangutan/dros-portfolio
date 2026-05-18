export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-quote">
        "Stay curious, stay organized, and never stop asking why."
      </p>
      <div className="footer-bar">
        <div className="footer-left">
          <span className="footer-copyright">© 2026 Dorothea</span>
          <span className="footer-dot">·</span>
          <span className="footer-signature">Built with curiosity + ☕️</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
          <a href="mailto:dorothearos@outlook.com" className="footer-link">Email</a>
        </div>
      </div>
    </footer>
  );
}