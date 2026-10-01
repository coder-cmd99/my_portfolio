import profile from "../data/profile.js";

function Github() {
  return (
    <section className="github-section">
      <div className="container">
        <div className="github-panel" data-reveal>
          <div className="github-icon"><i className="bi bi-github" /></div>
          <div className="github-copy">
            <p className="section-kicker">More on GitHub</p>
            <h2>Explore what I’m <span>building.</span></h2>
            <p>Explore my projects and coding practice on GitHub.</p>
          </div>
          <a href={profile.github} className="btn github-button" target="_blank" rel="noreferrer">
            Visit my GitHub <i className="bi bi-arrow-up-right ms-2" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Github;