import { useEffect, useState } from "react";
import { Collapse } from "bootstrap";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      let current = "home";
      navItems.forEach(([, id]) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 150) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    const menu = document.getElementById("portfolioNavbar");
    if (menu?.classList.contains("show")) {
      window.bootstrap?.Collapse.getOrCreateInstance(menu).hide();
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top site-navbar ${
        isScrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container">
        <a className="navbar-brand brand-mark" href="#home" onClick={closeMobileMenu}>
          <span className="brand-symbol">&lt;/&gt;</span>
          <span>Tharith<span className="brand-dot">.</span></span>
        </a>

        <div className="d-flex align-items-center gap-2 order-lg-3">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <i className={`bi ${theme === "light" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} />
          </button>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#portfolioNavbar"
            aria-controls="portfolioNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        <div className="collapse navbar-collapse order-lg-2" id="portfolioNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navItems.map(([label, id]) => (
              <li className="nav-item" key={id}>
                <a
                  className={`nav-link ${activeSection === id ? "active" : ""}`}
                  href={`#${id}`}
                  onClick={closeMobileMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;