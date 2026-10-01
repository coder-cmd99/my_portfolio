const interests = [
  {
    icon: "bi-android2",
    title: "Android Development",
    description:
      "Building modern Android applications with Kotlin and Jetpack Compose, with a focus on usability and clear interfaces.",
  },
  {
    icon: "bi-window",
    title: "Web Development",
    description:
      "Creating responsive, user-friendly websites using React, Bootstrap, and modern web fundamentals.",
  },
  {
    icon: "bi-database",
    title: "Database Development",
    description:
      "Working with relational databases such as MySQL and SQLite to organize and manage application data.",
  },
  {
    icon: "bi-lightbulb",
    title: "Continuous Learning",
    description:
      "Practicing consistently, exploring new tools, and improving my understanding of software development.",
  },
];

function Services() {
  return (
    <section className="section section-soft" id="what-i-do">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Areas of interest</p>
          <h2>What I <span className="accent-text">do</span></h2>
          <p>Areas I enjoy exploring as I grow as a developer.</p>
        </div>

        <div className="row g-4">
          {interests.map((item, index) => (
            <div className="col-sm-6 col-xl-3" key={item.title} data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}>
              <article className="interest-card h-100">
                <span className="interest-icon"><i className={`bi ${item.icon}`} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="interest-arrow"><i className="bi bi-arrow-up-right" /></span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;