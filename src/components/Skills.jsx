import React from "react";
import "./Skills.css";

const skillClusters = [
  {
    icon: "fas fa-brain",
    title: "AI, ML & MLOps",
    color: "var(--accent-violet)",
    colorRgb: "var(--accent-violet-rgb)",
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
    icon: "fas fa-database",
    title: "Data Engineering",
    color: "var(--accent-cyan)",
    colorRgb: "var(--accent-cyan-rgb)",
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
    icon: "fas fa-chart-bar",
    title: "Microsoft Data & BI",
    color: "var(--accent-emerald)",
    colorRgb: "var(--accent-emerald-rgb)",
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
    icon: "fas fa-code",
    title: "Software Engineering",
    color: "var(--accent-amber)",
    colorRgb: "var(--accent-amber-rgb)",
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
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-cluster-grid">
          {skillClusters.map((cluster, index) => (
            <div
              key={index}
              className="skill-cluster-card"
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
              style={{
                "--cluster-color": cluster.color,
                "--cluster-color-rgb": cluster.colorRgb,
              }}
            >
              <div className="cluster-header">
                <div className="cluster-icon">
                  <i className={cluster.icon}></i>
                </div>
                <h3>{cluster.title}</h3>
              </div>
              <div className="cluster-skills">
                {cluster.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-pill">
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
