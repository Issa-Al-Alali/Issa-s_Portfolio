import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <header className="about-header">
          <span className="section-tag" data-quiet="0.95">01 / About</span>
          <h2 className="display" data-split data-quiet="0.6">
            Engineering Background
          </h2>
        </header>

        {/* The red thread settles here and becomes the rule under the headline. */}
        <div className="about-thread" data-thread aria-hidden="true"></div>

        <div className="about-body">
          <div className="about-lead" data-quiet="0.95">
            <h3 data-split>
              Building reliable, maintainable data systems — from ingestion to
              analytics.
            </h3>
          </div>

          {/* Particles draw this: raw data, through a funnel, into ordered bars. */}
          <div className="about-figure" aria-hidden="true"></div>

          <div className="about-text">
            <p className="about-kicker" data-quiet="0.95">
              AI/Data Engineer · Master&apos;s in AI &amp; Data Engineering
            </p>

            <div className="about-copy" data-quiet="0.95">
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
            </div>

            <div className="about-education">
              <div className="education-item" data-quiet="0.95">
                <span className="edu-date">SEP 2026</span>
                <div className="edu-what">
                  <span className="edu-degree">
                    Master&apos;s in Artificial Intelligence and Data Engineering
                  </span>
                  <span className="edu-school">Lebanese University</span>
                </div>
              </div>
              <div className="education-item" data-quiet="0.95">
                <span className="edu-date">SEP 2024</span>
                <div className="edu-what">
                  <span className="edu-degree">
                    Bachelor of Science in Computer Science (B.Sc.)
                  </span>
                  <span className="edu-school">Lebanese University</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
