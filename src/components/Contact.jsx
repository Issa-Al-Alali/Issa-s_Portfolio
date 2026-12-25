import React, { useState } from "react";
import "./Contact.css";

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
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">07 / Contact</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
        </div>

        <div className="contact-bento">
          <div className="contact-intro-card" data-aos="fade-up">
            <h3>Open to data engineering, AI systems, and collaboration.</h3>
            <p>
              Feel free to reach out for technical discussions, opportunities,
              or just to say hello. Fastest responses via email or LinkedIn.
            </p>

            <div className="contact-actions">
              <a href="mailto:issa.al.alali@gmail.com" className="btn-primary">
                <i className="fas fa-envelope"></i>
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                <i className={`fas ${copied ? "fa-check" : "fa-copy"}`}></i>
                {copied ? "Copied!" : "Copy Address"}
              </button>
            </div>

            <div className="contact-social">
              <a
                href="https://www.linkedin.com/in/issaalalali"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://github.com/Issa-Al-Alali"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
                title="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://wa.link/3vpw42"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
              <a
                href="https://www.udemy.com/user/issa-al-alali/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Udemy"
                title="Udemy"
              >
                <i className="fas fa-book"></i>
              </a>
            </div>
          </div>

          <div
            className="contact-details-card"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            <div className="details-header">
              <span>contact.endpoints</span>
              <span className="details-dot"></span>
            </div>

            <div className="details-list">
              <a
                href="mailto:issa.al.alali@gmail.com"
                className="detail-row"
              >
                <span className="detail-key">email</span>
                <span className="detail-val">issa.al.alali@gmail.com</span>
              </a>
              <a href="tel:+96170144631" className="detail-row">
                <span className="detail-key">phone</span>
                <span className="detail-val">+961 70 144 631</span>
              </a>
              <div className="detail-row">
                <span className="detail-key">location</span>
                <span className="detail-val">Zahle / Beirut, Lebanon</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">languages</span>
                <span className="detail-val">AR · EN · ES (beginner)</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">timezone</span>
                <span className="detail-val">UTC+2 / UTC+3 (EET)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
