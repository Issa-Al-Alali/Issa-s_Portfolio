import React, { useState } from "react";
import "./Hero.css";
import portrait from "../assets/Images/issa-portrait.webp";
import TypeWriter from "./TypeWriter";

const roles = [
  "AI / Data Engineer",
  "Data Pipelines & ETL Architect",
  "Master's in AI & Data Engineering",
];

const metrics = [
  { value: "4+", label: "Years Engineering", sub: "Software · Mobile · Data" },
  { value: "2", label: "Data Roles", sub: "Kedra · Thales" },
  { value: "M.Sc.", label: "AI & Data Eng", sub: "Lebanese Univ · 2026" },
  { value: "100K+", label: "Records Processed", sub: "Pipelines & AI Agents" },
];

const telemetryRows = [
  { key: "role", value: "Data Engineer" },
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
      <div className="hero-track">
        <div className="hero-stage">
          <img
            className="hero-photo"
            src={portrait}
            width="330"
            height="490"
            alt="Issa Al-Alali — AI/Data Engineer"
          />

          <h1 className="hero-name" aria-label="Issa Al-Alali">
            <span className="hero-name-line">Issa</span>{" "}
            <span className="hero-name-line" data-quiet="0.5">
              Al-Alali
            </span>
          </h1>

          <div className="hero-copy" data-quiet="0.95">
            <p className="hero-status" data-intro>
              Data Engineer @ Kedra · Beirut / Zahle, LB
            </p>
            <p className="hero-role" data-intro>
              <TypeWriter words={roles} speed={65} deleteSpeed={32} pause={2200} />
            </p>
            <div className="hero-actions" data-intro>
              <a href="#contact" className="btn-primary" data-magnetic>
                Get in Touch
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
                data-magnetic
              >
                <i className={`fas ${copied ? "fa-check" : "fa-copy"}`} aria-hidden="true"></i>
                <span aria-live="polite">
                  {copied ? "Email Copied" : "issa.al.alali@gmail.com"}
                </span>
              </button>
            </div>
          </div>

          <p className="hero-caption" data-intro>
            issa_al_alali.profile
          </p>
        </div>
      </div>

      <div className="hero-ledger container">
        <p className="hero-summary" data-split data-quiet="0.95">
          Data Engineer with a software engineering background and 4+ years of
          development experience. Currently building data pipelines and web
          scrapers at <strong>Kedra</strong> using Dagster, MongoDB, and MinIO.
          Previously developed ETL pipelines, SSAS Tabular models, and Power BI
          reports at <strong>Thales</strong>.
        </p>

        <div className="metrics" data-quiet="0.85">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-sub">{metric.sub}</span>
            </div>
          ))}
        </div>

        <div className="hero-meta" data-quiet="0.95">
          <div className="telemetry">
            <div className="telemetry-header">
              <span>system.metadata</span>
              <span className="telemetry-status">ACTIVE</span>
            </div>
            <dl>
              {telemetryRows.map((row) => (
                <div key={row.key} className="telemetry-row">
                  <dt>{row.key}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/Issa-Al-Alali"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              title="GitHub"
              aria-label="GitHub"
              data-magnetic
            >
              <i className="fab fa-github" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/issaalalali"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              title="LinkedIn"
              aria-label="LinkedIn"
              data-magnetic
            >
              <i className="fab fa-linkedin-in" aria-hidden="true"></i>
            </a>
            <a
              href="https://wa.link/3vpw42"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              title="WhatsApp"
              aria-label="WhatsApp"
              data-magnetic
            >
              <i className="fab fa-whatsapp" aria-hidden="true"></i>
            </a>
            <span className="hero-phone">
              <i className="fas fa-phone" aria-hidden="true"></i>
              +961 70 144 631
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
