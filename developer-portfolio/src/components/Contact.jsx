import { useState } from "react";
import profile from "../data/profile.js";

const contactItems = [
  { label: "Email", value: profile.email, icon: "bi-envelope", href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, icon: "bi-telephone" , href: `tel:${profile.phone}` },
  { label: "Location", value: profile.location, icon: "bi-geo-alt", href: `https://maps.app.goo.gl/2foLX5by793yR23W9?d=${encodeURIComponent(profile.location)}` },
  { label: "GitHub", value: "View my repositories", icon: "bi-github", href: profile.github },
  {
    label: "LinkedIn",
    value: "Connect with me",
    icon: "bi-linkedin",
    href: profile.linkedin,
  },
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }

    // Connect this handler to an email service or backend when one is available.
    setSubmitted(true);
    form.reset();
    form.classList.remove("was-validated");
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Let’s talk</p>
          <h2>Have a project or opportunity <span className="accent-text">in mind?</span></h2>
          <p>I’m open to connecting about internships, projects, and learning opportunities.</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-5" data-reveal>
            <div className="contact-intro">
              <h3>Get in touch</h3>
              <p>
                Feel free to reach out. I’d be glad to hear from you and will
                respond as soon as I can.
              </p>
            </div>

            <div className="contact-details">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <span className="contact-icon"><i className={`bi ${item.icon}`} /></span>
                    <span>
                      <span className="contact-label">{item.label}</span>
                      <span className="contact-value">{item.value}</span>
                    </span>
                    {item.href && <i className="bi bi-arrow-up-right contact-arrow" />}
                  </>
                );

                return item.href ? (
                  <a
                    className="contact-item"
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="contact-item" key={item.label}>{content}</div>
                );
              })}
            </div>
          </div>

          <div className="col-lg-7" data-reveal>
            <form className="contact-form panel-card" onSubmit={handleSubmit} noValidate>
              {submitted && (
                <div className="alert alert-success" role="status">
                  Thanks for your message! This demo form is frontend-only. Connect it
                  to an email service or backend to receive submissions.
                </div>
              )}

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="contactName" className="form-label">Name</label>
                  <input
                    id="contactName"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    required
                  />
                  <div className="invalid-feedback">Please enter your name.</div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="contactEmail" className="form-label">Email</label>
                  <input
                    id="contactEmail"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                  <div className="invalid-feedback">Please enter a valid email.</div>
                </div>

                <div className="col-12">
                  <label htmlFor="contactSubject" className="form-label">Subject</label>
                  <input
                    id="contactSubject"
                    name="subject"
                    type="text"
                    className="form-control"
                    placeholder="What would you like to discuss?"
                    required
                  />
                  <div className="invalid-feedback">Please add a subject.</div>
                </div>

                <div className="col-12">
                  <label htmlFor="contactMessage" className="form-label">Message</label>
                  <textarea
                    id="contactMessage"
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Write your message..."
                    required
                  />
                  <div className="invalid-feedback">Please write a message.</div>
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-primary-custom">
                    Send Message <i className="bi bi-send ms-2" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;