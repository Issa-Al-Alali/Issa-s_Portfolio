import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <a href="#home" className="footer-brand">
              <span className="brand-tilde">~/</span>issa
            </a>
            <p>AI/Data Engineer | Master&apos;s in AI &amp; Data Engineering</p>
            <span className="footer-location">
              <i className="fas fa-location-dot"></i> Zahle / Beirut, Lebanon
            </span>
          </div>

          <div className="footer-col">
            <h4>Languages</h4>
            <ul>
              <li>Arabic — Mother Tongue</li>
              <li>English — Fluent</li>
              <li>Spanish — Beginner</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Strengths</h4>
            <ul>
              <li>Reliable under pressure</li>
              <li>High ownership &amp; trust</li>
              <li>Independent execution</li>
              <li>Clear cross-team communication</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Issa Al-Alali. All rights reserved.</p>
          <a href="#home" className="back-to-top">
            Back to top <i className="fas fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
