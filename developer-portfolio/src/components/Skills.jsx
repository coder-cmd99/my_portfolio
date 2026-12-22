import skillGroups from "../data/skills.js";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">My toolkit</p>
          <h2>Skills I’m <span className="accent-text">developing</span></h2>
          <p>Technologies I have explored through coursework, practice, and personal projects.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {skillGroups.map((group, index) => (
            <div
              className="col-md-6 col-lg-4"
              key={group.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <article className="skill-card h-100">
                <div className="skill-card-heading">
                  <span className="skill-icon"><i className={`bi ${group.icon}`} /></span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
