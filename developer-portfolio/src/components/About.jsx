import profile from "../data/profile.js";

const info = [
  { label: "Name", value: profile.name, icon: "bi-person" },
  { label: "Location", value: profile.location, icon: "bi-geo-alt" },
  { label: "Education", value: "Information Technology", icon: "bi-mortarboard" },
  { label: "Main interest", value: "Android development", icon: "bi-phone" },
  { label: "Current status", value: "Third-year student", icon: "bi-activity" },
];

function About() {
  return (
    <section className="section section-soft" id="about">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">A little about me</p>
          <h2>Curious by nature. <span className="accent-text">Building with purpose.</span></h2>
          <p>Learning the craft of software development one project at a time.</p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-7" data-reveal>
            <div className="about-copy panel-card h-100">
              <div className="section-icon"><i className="bi bi-person-lines-fill" /></div>
              <h3>About Me</h3>
              <p>
                I am a third-year Information Technology student interested in
                software and mobile application development. I have been
                developing my programming skills through university coursework,
                academic projects, and self-learning.
              </p>
              <p>
                My main interest is Android development, particularly building
                clean and user-friendly mobile applications. I also enjoy
                exploring web technologies and learning how thoughtful design
                and reliable code come together to solve real problems.
              </p>
              <p className="mb-0">
                I am looking for opportunities to keep learning, contribute to
                a supportive team, and grow into a well-rounded developer.
              </p>
            </div>
          </div>

          <div className="col-lg-5" data-reveal>
            <div className="about-info panel-card h-100">
              <h3 className="mb-4">Quick information</h3>
              <div className="info-list">
                {info.map((item) => (
                  <div className="info-row" key={item.label}>
                    <span className="info-icon"><i className={`bi ${item.icon}`} /></span>
                    <div>
                      <span className="info-label">{item.label}</span>
                      <p>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;