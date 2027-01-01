import React, { useState } from "react";
import "./Contact.css";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/issaalalali",
    icon: "fab fa-linkedin-in",
  },
  {
    label: "GitHub",
    href: "https://github.com/Issa-Al-Alali",
    icon: "fab fa-github",
  },
  {
    label: "WhatsApp",
    href: "https://wa.link/3vpw42",
    icon: "fab fa-whatsapp",
  },
  {
    label: "Udemy",
    href: "https://www.udemy.com/user/issa-al-alali/",
    icon: "fas fa-book",
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("issa.al.alali@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:issa.al.alali@gmail.com";
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <span className="section-tag" data-quiet="0.95">07 / Contact</span>
        <h2 className="contact-title">
          Let&apos;s Connect
          {/* Every particle on the page ends up here, as the full stop. */}
          <span className="contact-dot" aria-hidden="true"></span>
        </h2>

        <div className="contact-body">
          <div className="contact-intro">
            <h3>Open to data engineering, AI systems, and collaboration.</h3>
            <p>
              Feel free to reach out for technical discussions, opportunities,
              or just to say hello. Fastest responses via email or LinkedIn.
            </p>

            <div className="contact-actions">
              <a
                href="mailto:issa.al.alali@gmail.com"
                className="btn-primary"
                data-magnetic
              >
                <i className="fas fa-envelope" aria-hidden="true"></i>
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
                data-magnetic
              >
                <i
                  className={`fas ${copied ? "fa-check" : "fa-copy"}`}
                  aria-hidden="true"
                ></i>
                <span aria-live="polite">
                  {copied ? "Copied!" : "Copy Address"}
                </span>
              </button>
            </div>

            <div className="contact-social">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={label}
                  title={label}
                  data-magnetic
                >
                  <i className={icon} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-details">
            <p className="details-title">contact.endpoints</p>
            <dl>
              <div>
                <dt>email</dt>
                <dd>
                  <a href="mailto:issa.al.alali@gmail.com">
                    issa.al.alali@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>phone</dt>
                <dd>
                  <a href="tel:+96170144631">+961 70 144 631</a>
                </dd>
              </div>
              <div>
                <dt>location</dt>
                <dd>Zahle / Beirut, Lebanon</dd>
              </div>
              <div>
                <dt>languages</dt>
                <dd>AR · EN · ES (beginner)</dd>
              </div>
              <div>
                <dt>timezone</dt>
                <dd>UTC+2 / UTC+3 (EET)</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
