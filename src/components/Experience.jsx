import React from "react";
import "./Experience.css";

import amedazImage from "../assets/Images/amedaz.png";
import freelanceImage from "../assets/Images/freelance.webp";
import megabeeImage from "../assets/Images/megabee.png";

const experienceData = [
  {
    initials: "K",
    alt: "Kedra",
    title: "Data Engineer",
    company: "Kedra, Beirut",
    type: "Full-time",
    date: "Oct 2026 - Present",
    current: true,
    points: [
      "Design and develop automated data pipelines using <strong>Dagster</strong> for web data ingestion and processing.",
      "Build <strong>web scrapers</strong> to collect documents and extract their metadata from online sources.",
      "Manage document and metadata storage using <strong>MinIO</strong> and <strong>MongoDB</strong>.",
    ],
  },
  {
    initials: "TH",
    alt: "Thales",
    title: "Data Engineering Intern",
    company: "Thales, Beirut",
    type: "Internship",
    date: "Apr 2026 - Oct 2026",
    points: [
      "Developed and maintained enterprise <strong>ETL</strong> and data integration pipelines.",
      "Designed and implemented data workflows using <strong>Talend</strong> and <strong>Azure Data Factory</strong>.",
      "Worked with <strong>Microsoft SQL Server</strong> for database development, data transformation, querying, and data preparation.",
      "Developed <strong>SSAS Tabular models/cubes</strong> to structure and expose analytical data for reporting and business analysis.",
      "Created <strong>Power BI</strong> reports and dashboards based on enterprise data models.",
      "Worked across the data engineering lifecycle, from data extraction and transformation to modeling and visualization.",
    ],
  },
  {
    image: freelanceImage,
    alt: "Freelance",
    title: "Freelance Flutter/Full-Stack Developer",
    company: "Self-employed",
    type: "Freelance",
    date: "Feb 2022 - Oct 2026",
    points: [
      "Managed the full development lifecycle for diverse clients, from <strong>UI/UX design</strong> to backend and Firebase integration.",
      "Engineered custom mobile solutions and implemented <strong>RESTful APIs</strong> and data security.",
    ],
  },
  {
    image: amedazImage,
    alt: "Amedaz",
    title: "Mobile App Developer (Flutter)",
    company: "Amedaz, Zahle",
    type: "Full-time",
    date: "Sep 2024 - Mar 2026",
    points: [
      "Developed cross-platform mobile applications using <strong>Flutter</strong>, focusing on offline data synchronization and complex SQL-based state management.",
      "Optimized application performance and load time through efficient <strong>API integration</strong>.",
    ],
  },
  {
    image: megabeeImage,
    alt: "Mega-bee",
    title: "Flutter Developer Intern",
    company: "Mega-bee",
    type: "Internship",
    date: "Aug 2023 - Sep 2023",
    points: [
      "Contributed to the design and testing of new features within a professional <strong>Agile</strong> environment.",
      "Worked with a team of engineers to design, develop, and test mobile app features using <strong>Flutter</strong>.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">03 / Experience</span>
          <h2 className="section-title">Work History</h2>
        </div>

        <div className="timeline">
          {experienceData.map((job, index) => (
            <div
              key={`${job.company}-${job.date}`}
              className={`timeline-item ${job.current ? "is-current" : ""}`}
              data-aos="fade-up"
              data-aos-delay={50 * index}
            >
              <div className="timeline-dot" aria-hidden="true"></div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <div className="timeline-brand">
                    <div className="timeline-image">
                      {job.image ? (
                        <img src={job.image} alt={job.alt} />
                      ) : (
                        <span
                          className="timeline-company-badge"
                          aria-label={job.alt}
                        >
                          {job.initials}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3>{job.title}</h3>
                      <div className="timeline-meta">
                        <span className="timeline-company">{job.company}</span>
                        <span className="job-type">{job.type}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`timeline-date ${job.current ? "current" : ""}`}
                  >
                    {job.current && <span className="live-indicator"></span>}
                    {job.date}
                  </span>
                </div>

                <ul className="timeline-points">
                  {job.points.map((point, i) => (
                    <li
                      key={i}
                      dangerouslySetInnerHTML={{ __html: point }}
                    ></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
