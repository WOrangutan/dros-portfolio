export default function Nav({ dark, setDark }) {
  return (
    <header className="nav">
      <nav className="nav-inner">
        <a href="/" className="nav-logo">Dorothea</a>
        <div className="nav-links">
          {[
            { label: "Story", href: "#story" },
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
          ].map(({ label, href }) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
          <button onClick={() => setDark((d) => !d)} aria-label="Toggle dark mode" className="nav-toggle">
            {dark ? (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
              </svg>
            ) : (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}