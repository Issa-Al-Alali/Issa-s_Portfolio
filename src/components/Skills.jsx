import React from "react";
import "./Skills.css";

const skillClusters = [
  {
    code: "01",
    icon: "fas fa-database",
    title: "Data Engineering & Warehousing",
    summary: "Orchestrated ingestion, ETL pipelines, and distributed data systems.",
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
    <section id="skills" className="stack">
      <header className="stack-header container">
        <span className="section-tag" data-quiet="0.95">02 / Technical Stack</span>
        <h2 className="display" data-split data-quiet="0.8">
          Tools &amp; Capabilities
        </h2>
        <p className="stack-intro" data-quiet="0.95">
          Core technologies across data engineering, enterprise BI, applied
          machine learning, and software delivery.
        </p>
      </header>

      <div className="stack-body container">
        {/* Desktop: the four clusters turn here while the modules scroll by. */}
        <div className="stack-stage" aria-hidden="true"></div>

        <div className="stack-modules">
          {skillClusters.map((cluster, index) => (
            <article key={cluster.code} className="stack-module">
              <div className="stack-slot" aria-hidden="true"></div>
              <div className="stack-rule" aria-hidden="true"></div>
              <div className="stack-copy" data-quiet="0.95">
                <p className="stack-meta">
                  <span>
                    <i className={cluster.icon} aria-hidden="true"></i>
                    MODULE {cluster.code}
                  </span>
                  <span className="stack-count">{cluster.skills.length}</span>
                </p>
                <h3>{cluster.title}</h3>
                <p className="stack-summary">{cluster.summary}</p>
                <ul className="stack-skills">
                  {cluster.skills.map((skill, i) => (
                    <li key={skill} data-skill={index * 16 + i + 1}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
