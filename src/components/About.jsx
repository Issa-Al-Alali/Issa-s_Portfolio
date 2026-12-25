import React from "react";
import "./About.css";
import aboutImage from "../assets/Images/about.jpg";

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">My Journey</h2>
        </div>
        <div className="about-content">
          <div
            className="about-image"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <img src={aboutImage} alt="Issa Al-Alali" />
          </div>
          <div className="about-text" data-aos="fade-left" data-aos-delay="400">
            <h3>AI/Data Engineer | Master's in AI &amp; Data Engineering</h3>
            <p className="about-tagline">
              <i>
                Bridging 4+ Years of Software Engineering with Reliable Data
                Pipelines, BI &amp; AI
              </i>
            </p>
            <p>
              Data Engineer with a software engineering background and 4+ years
              of development experience. Currently building automated data
              pipelines and web scrapers at Kedra using Dagster, with MongoDB
              and MinIO for document and metadata storage. Previously developed
              enterprise ETL pipelines, Talend and Azure Data Factory workflows,
              SSAS Tabular models, and Power BI reports at Thales. Holding a
              Master's in AI and Data Engineering, with a focus on building
              reliable, maintainable data solutions.
            </p>
            <div className="about-education">
              <div className="education-item">
                <i className="fas fa-graduation-cap"></i>
                <div>
                  <strong>
                    Master's in Artificial Intelligence and Data Engineering
                  </strong>
                  <span>Lebanese University — Sep 2026</span>
                </div>
              </div>
              <div className="education-item">
                <i className="fas fa-graduation-cap"></i>
                <div>
                  <strong>Bachelor of Science in Computer Science (B.Sc.)</strong>
                  <span>Lebanese University — Sep 2024</span>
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
