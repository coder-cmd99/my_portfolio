import profile from "../data/profile.js";

const subjects = [
  "Android Development",
  "Database",
  "Java Programming",
  "Data Structures",
  "Networking",
  "Web Development",
];

function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">My learning journey</p>
          <h2>Education & <span className="accent-text">growth</span></h2>
          <p>Building a strong foundation through formal study and hands-on practice.</p>
        </div>

        <div className="education-card panel-card" data-reveal>
          <div className="education-marker"><i className="bi bi-mortarboard-fill" /></div>
          <div className="education-content">
            <div className="education-meta">
              <span className="education-status"><span /> In progress</span>
              <span className="education-year">{profile.studyYear}</span>
            </div>
            <h3>{profile.university}</h3>
            <p className="education-degree">{profile.degree}</p>
            <p>
              Studying core computing concepts while developing practical
              experience through academic assignments and personal projects.
            </p>
            <div className="subject-list">
              {subjects.map((subject) => (
                <span key={subject}>{subject}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;