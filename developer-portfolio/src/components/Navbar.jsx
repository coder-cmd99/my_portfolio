import { useEffect, useState } from "react";
import profile from "../data/profile.js";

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      let current = "home";

      navItems.forEach(([, id]) => {
        const section = document.getElementById(id);

        if (section) {
          const sectionTop = section.getBoundingClientRect().top;

          if (sectionTop <= 150) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);
  const handleNavClick = (e, id) => {
    e.preventDefault();

    const target = document.getElementById(id);
    if (!target) return;

    setActiveSection(id);
    closeMobileMenu();
    window.history.pushState(null, "", `#${id}`);

    // Align the section heading below the fixed navbar so section padding
    // doesn't look like a large blank gap after navigation.
    requestAnimationFrame(() => {
      const navbarHeight =
        document.querySelector(".site-navbar")?.offsetHeight || 80;
      const destination = target.querySelector(".section-heading") || target;
      const targetPosition =
        destination.getBoundingClientRect().top + window.scrollY - navbarHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });
    });
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top site-navbar ${
        isScrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container">
        <a
          className="navbar-brand brand-mark"
          href="#home"
          onClick={() => {
            setActiveSection("home");
            closeMobileMenu();
          }}
          aria-label="Go to home"
        >
          <span className="brand-symbol">&lt;/&gt;</span>
          <span>
            {profile.name}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <div className="d-flex align-items-center gap-2 order-lg-3">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <i
              className={`bi ${
                theme === "light" ? "bi-sun-fill" : "bi-moon-stars-fill"
              }`}
            />
          </button>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="portfolioNavbar"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        <div
          className={`collapse navbar-collapse order-lg-2 ${
            mobileOpen ? "show" : ""
          }`}
          id="portfolioNavbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navItems.map(([label, id]) => (
              <li className="nav-item" key={id}>
                <a
                  className={`nav-link ${activeSection === id ? "active" : ""}`}
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  aria-current={activeSection === id ? "page" : undefined}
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
