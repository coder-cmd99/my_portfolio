import profile from "../data/profile.js";

const techBadges = [
  "Kotlin",
  "Java",
  "Android",
  "Jetpack Compose",
  "React",
  "Bootstrap",
];

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7" data-reveal>
            <p className="eyebrow">
              <span className="status-dot" />
              Available for internship opportunities
            </p>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="accent-text">{profile.name}</span>
              <br />
              <span className="hero-role">
                I build thoughtful digital experiences.
              </span>
            </h1>

            <p className="hero-subtitle">{profile.role}</p>

            <p className="hero-description">
              I am an Information Technology student passionate about Android
              development and modern software development. I enjoy building
              user-friendly applications, learning new technologies, and
              improving my programming skills through academic projects and
              self-learning.
            </p>

            <div className="d-flex flex-wrap gap-3 hero-actions">
              <a href="#projects" className="btn btn-primary-custom">
                View My Projects <i className="bi bi-arrow-up-right ms-2" />
              </a>
              <a href="#contact" className="btn btn-outline-custom">
                Contact Me
              </a>
            </div>

            <div className="hero-tech-list" aria-label="Technologies">
              {techBadges.map((tech) => (
                <span className="tech-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="col-lg-5" data-reveal>
            <div className="hero-art-wrap">
              <div className="hero-glow" />
              <div className="hero-profile-card">
                <div className="profile-card-top">
                  <span className="window-dot dot-red" />
                  <span className="window-dot dot-yellow" />
                  <span className="window-dot dot-green" />
                  <span className="profile-card-label">Tharith Dev.</span>
                </div>

                <img
                  className="profile-avatar profile-photo"
                  src="/images/my_profile.jpg"
                  alt={`${profile.name} portrait`}
                />
                <p className="profile-greeting">
                  Hello, world! <span>👋</span>
                </p>
                <h2>{profile.name}</h2>
                <p className="profile-card-role">Aspiring Android Developer</p>

                <div className="profile-code">
                  <span className="code-purple">const</span> passion{" "}
                  <span className="code-light">=</span>{" "}
                  <span className="code-green">
                    &quot;building useful apps&quot;
                  </span>
                  ;
                </div>

                <div className="profile-card-footer">
                  <span>
                    <i className="bi bi-geo-alt me-1" />
                    {profile.location}
                  </span>
                  <span className="profile-available">
                    <span /> Learning & building
                  </span>
                </div>
              </div>

              <div className="floating-note note-code">
                <i className="bi bi-code-slash" /> Clean code
              </div>
              <div className="floating-note note-android">
                <i className="bi bi-android2" /> Android
              </div>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="scroll-cue"
          aria-label="Scroll to About section"
        >
          <span /> Scroll to explore
        </a>
      </div>
    </section>
  );
}

export default Hero;
