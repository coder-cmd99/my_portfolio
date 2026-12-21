
import { useState } from "react";
import profile from "../data/profile.js";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpvgowz";

const contactItems = [
  { label: "Email", value: profile.email, icon: "bi-envelope", href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, icon: "bi-telephone", href: `tel:${profile.phone}` },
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    // Bootstrap validation
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }

    setIsSubmitting(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitted(true);
        form.reset();
        form.classList.remove("was-validated");
      } else {
        setError(
          result.errors
            ?.map((item) => item.message)
            .join(", ") || "Unable to send your message. Please try again."
        );
      }
    } catch (err) {
      setError("Network error. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">Let’s talk</p>
          <h2>
            Have a project or opportunity{" "}
            <span className="accent-text">in mind?</span>
          </h2>
          <p>
            I’m open to connecting about internships, projects, and learning opportunities.
          </p>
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
                    <span className="contact-icon">
                      <i className={`bi ${item.icon}`} />
                    </span>
                    <span>
                      <span className="contact-label">{item.label}</span>
                      <span className="contact-value">{item.value}</span>
                    </span>
                    {item.href && (
                      <i className="bi bi-arrow-up-right contact-arrow" />
                    )}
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
                  <div className="contact-item" key={item.label}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-lg-7" data-reveal>
            <form
              className="contact-form panel-card"
              onSubmit={handleSubmit}
              noValidate
            >
              {submitted && (
                <div className="alert alert-success" role="status">
                  Thank you for reaching out! Your message has been sent
                  successfully. I'll get back to you soon.
                </div>
              )}

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="contactName" className="form-label">
                    Name
                  </label>
                  <input
                    id="contactName"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    required
                    disabled={isSubmitting}
                  />
                  <div className="invalid-feedback">
                    Please enter your name.
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="contactEmail" className="form-label">
                    Email
                  </label>
                  <input
                    id="contactEmail"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                    disabled={isSubmitting}
                  />
                  <div className="invalid-feedback">
                    Please enter a valid email.
                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="contactSubject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contactSubject"
                    name="subject"
                    type="text"
                    className="form-control"
                    placeholder="What would you like to discuss?"
                    required
                    disabled={isSubmitting}
                  />
                  <div className="invalid-feedback">
                    Please add a subject.
                  </div>
                </div>

                <div className="col-12">
                  <label htmlFor="contactMessage" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contactMessage"
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Write your message..."
                    required
                    disabled={isSubmitting}
                  />
                  <div className="invalid-feedback">
                    Please write a message.
                  </div>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-primary-custom"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <i
                      className={`bi ${
                        isSubmitting
                          ? "bi-arrow-repeat"
                          : "bi-send"
                      } ms-2`}
                    />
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
