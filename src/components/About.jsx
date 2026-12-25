import React from "react";
import "./About.css";
import aboutImage from "../assets/Images/about.jpg";

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">01 / About</span>
          <h2 className="section-title">Engineering Background</h2>
        </div>

        <div className="about-bento">
          <div className="about-photo-card" data-aos="fade-up">
            <img src={aboutImage} alt="Issa Al-Alali" />
          </div>

          <div className="about-copy-card" data-aos="fade-up" data-aos-delay="80">
            <span className="about-kicker">
              AI/Data Engineer · Master&apos;s in AI &amp; Data Engineering
            </span>
            <h3>
              Building reliable, maintainable data systems — from ingestion to
              analytics.
            </h3>
            <p>
              Data Engineer with a software engineering background and 4+ years
              of development experience. Currently building automated data
              pipelines and web scrapers at <strong>Kedra</strong> using
              Dagster, with MongoDB and MinIO for document and metadata storage.
              Previously developed enterprise ETL pipelines, Talend and Azure
              Data Factory workflows, SSAS Tabular models, and Power BI reports
              at <strong>Thales</strong>.
            </p>
            <p>
              Holding a Master&apos;s in AI and Data Engineering from Lebanese
              University, I combine strong backend and mobile fundamentals with
              modern data engineering and applied ML workflows.
            </p>

            <div className="about-education">
              <div className="education-item">
                <div className="edu-left">
                  <span className="edu-degree">
                    Master&apos;s in Artificial Intelligence and Data Engineering
                  </span>
                  <span className="edu-school">Lebanese University</span>
                </div>
                <span className="edu-date">SEP 2026</span>
              </div>
              <div className="education-item">
                <div className="edu-left">
                  <span className="edu-degree">
                    Bachelor of Science in Computer Science (B.Sc.)
                  </span>
                  <span className="edu-school">Lebanese University</span>
                </div>
                <span className="edu-date">SEP 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
