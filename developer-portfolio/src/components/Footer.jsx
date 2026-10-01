import profile from "../data/profile.js";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="#home">
              <span className="brand-symbol">&lt;/&gt;</span> {profile.name}
            </a>
            <p>
              IT student and aspiring developer focused on building useful,
              user-friendly applications.
            </p>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <i className="bi bi-github" />
            </a>
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <i className="bi bi-linkedin" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <i className="bi bi-envelope" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {profile.name}. All Rights Reserved.</span>
          <a href="#home">Back to top <i className="bi bi-arrow-up ms-1" /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;