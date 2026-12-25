import React from "react";
import "./Skills.css";

const skillClusters = [
  {
    code: "01",
    icon: "fas fa-database",
    title: "Data Engineering & Warehousing",
    summary: "Orchestrated ingestion, ETL pipelines, and distributed data systems.",
    span: "wide",
    featured: true,
    skills: [
      "Dagster",
      "Apache Airflow",
      "Talend",
      "Azure Data Factory",
      "Apache Spark",
      "Spark SQL",
      "Hadoop / HDFS",
      "HBase",
      "Apache Kafka",
      "MinIO",
      "Data Warehousing",
      "ETL & Data Pipelines",
      "Web Scraping",
    ],
  },
  {
    code: "02",
    icon: "fas fa-chart-bar",
    title: "Microsoft Data & BI",
    summary: "Enterprise SQL modeling, OLAP cubes, and semantic reporting.",
    span: "narrow",
    skills: [
      "Microsoft SQL Server",
      "SSAS Tabular",
      "Tabular Models / Cubes",
      "Power BI",
      "PostgreSQL",
      "MySQL / SQLite",
      "MongoDB",
      "Dimensional Modeling",
      "Enterprise Data Models",
      "Semantic Models",
    ],
  },
  {
    code: "03",
    icon: "fas fa-brain",
    title: "AI, ML & MLOps",
    summary: "Deep learning, LLM systems, and reproducible model lifecycles.",
    span: "narrow",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "LLM Fine-Tuning",
      "LoRA / PEFT",
      "CNNs / RNNs / LSTMs",
      "Feature Engineering",
      "LangChain / LangGraph",
      "Ollama",
      "MLflow / DVC",
      "Reinforcement Learning",
      "Explainable AI",
      "Federated Learning",
    ],
  },
  {
    code: "04",
    icon: "fas fa-code",
    title: "Software Engineering & Delivery",
    summary: "Full-stack backends, cross-platform apps, APIs, and CI/CD automation.",
    span: "wide",
    skills: [
      "Python",
      "SQL",
      "JavaScript / Node.js",
      "React / Next.js",
      "C#",
      "Dart / Flutter",
      "RESTful APIs",
      "gRPC / ConnectRPC",
      "Git / GitHub / GitLab",
      "Docker",
      "CI/CD & GitHub Actions",
      "UI Testing",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">02 / Technical Stack</span>
          <h2 className="section-title">Tools &amp; Capabilities</h2>
          <p className="section-subtitle">
            Core technologies across data engineering, enterprise BI, applied
            machine learning, and software delivery.
          </p>
        </div>

        <div className="skills-bento-grid">
          {skillClusters.map((cluster, index) => (
            <div
              key={cluster.code}
              className={`skill-bento-card ${cluster.span} ${cluster.featured ? "is-featured" : ""}`}
              data-aos="fade-up"
              data-aos-delay={60 * index}
            >
              <div className="bento-card-top">
                <div className="bento-title-group">
                  <div className="bento-icon">
                    <i className={cluster.icon}></i>
                  </div>
                  <div>
                    <span className="bento-code">MODULE {cluster.code}</span>
                    <h3>{cluster.title}</h3>
                  </div>
                </div>
                <span className="bento-count">{cluster.skills.length}</span>
              </div>

              <p className="bento-summary">{cluster.summary}</p>

              <div className="cluster-skills">
                {cluster.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
