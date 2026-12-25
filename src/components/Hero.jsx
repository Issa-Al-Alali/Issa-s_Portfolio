import React, { useState } from "react";
import "./Hero.css";
import heroImage from "../assets/Images/issa.png";
import TypeWriter from "./TypeWriter";

const metrics = [
  { value: "4+", label: "Years Engineering", sub: "Software · Mobile · Data" },
  { value: "2", label: "Data Roles", sub: "Kedra · Thales" },
  { value: "M.Sc.", label: "AI & Data Eng", sub: "Lebanese Univ · 2026" },
  { value: "100K+", label: "Records Processed", sub: "Pipelines & AI Agents" },
];

const telemetryRows = [
  { key: "role", value: "Data Engineer", highlight: true },
  { key: "org", value: "Kedra, Beirut" },
  { key: "prev", value: "Thales (ETL / BI)" },
  { key: "stack", value: "Dagster · MinIO · MongoDB" },
  { key: "bi", value: "SQL Server · SSAS · Power BI" },
  { key: "degree", value: "M.Sc. AI & Data Eng (2026)" },
];

const Hero = () => {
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
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left" data-aos="fade-up">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true"></span>
              <span>Data Engineer @ Kedra · Beirut / Zahle, LB</span>
            </div>

            <h1 className="hero-title">Issa Al-Alali</h1>

            <div className="hero-role">
              <span className="role-prompt" aria-hidden="true">
                &gt;_
              </span>
              <TypeWriter
                words={[
                  "AI / Data Engineer",
                  "Data Pipelines & ETL Architect",
                  "Master's in AI & Data Engineering",
                ]}
                speed={65}
                deleteSpeed={32}
                pause={2200}
              />
            </div>

            <p className="hero-summary">
              Data Engineer with a software engineering background and 4+ years
              of development experience. Currently building data pipelines and
              web scrapers at <strong>Kedra</strong> using Dagster, MongoDB,
              and MinIO. Previously developed ETL pipelines, SSAS Tabular
              models, and Power BI reports at <strong>Thales</strong>.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Get in Touch
                <i className="fas fa-arrow-right"></i>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                <i className={`fas ${copied ? "fa-check" : "fa-copy"}`}></i>
                {copied ? "Email Copied" : "issa.al.alali@gmail.com"}
              </button>
            </div>

            <div className="hero-social">
              <a
                href="https://github.com/Issa-Al-Alali"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub"
                aria-label="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/issaalalali"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://wa.link/3vpw42"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
              <span className="hero-phone">
                <i className="fas fa-phone"></i>
                +961 70 144 631
              </span>
            </div>
          </div>

          <div className="hero-right" data-aos="fade-up" data-aos-delay="120">
            <div className="profile-bento">
              <div className="portrait-frame">
                <div className="portrait-stage">
                  <img
                    src={heroImage}
                    alt="Issa Al-Alali — AI/Data Engineer"
                  />
                </div>
                <div className="portrait-caption">
                  <span className="caption-dot"></span>
                  <span>issa_al_alali.profile</span>
                </div>
              </div>

              <div className="telemetry-card">
                <div className="telemetry-header">
                  <span className="telemetry-title">
                    <i className="fas fa-terminal"></i>
                    system.metadata
                  </span>
                  <span className="telemetry-status">ACTIVE</span>
                </div>
                <div className="telemetry-body">
                  {telemetryRows.map((row) => (
                    <div key={row.key} className="telemetry-row">
                      <span className="telemetry-key">{row.key}</span>
                      <span
                        className={`telemetry-val ${row.highlight ? "accent" : ""}`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-strip" data-aos="fade-up" data-aos-delay="180">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-sub">{metric.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
