import React from "react";
import "./FeaturedProjects.css";

const featuredProjects = [
  {
    id: "dag_vendor_agent",
    title: "AI-Powered Marketplace Vendor Analysis Agent",
    tag: "Agentic AI",
    description:
      "End-to-end Agentic AI system using Groq (Llama 3.3) and Google Gemini to evaluate e-commerce vendor performance on the Olist marketplace dataset (100K+ records).",
    highlights: [
      "Multi-step Evaluator-Optimizer loop",
      "Chain-of-Thought & Few-Shot prompting",
      "5+ prompting techniques",
    ],
    architecture: [
      { kind: "SOURCE", label: "Olist Dataset", sub: "100K+ records" },
      { kind: "TRANSFORM", label: "Data Processing", sub: "pandas / metrics" },
      { kind: "MODEL", label: "LLM Agent", sub: "groq · gemini" },
      { kind: "LOOP", label: "Evaluator-Opt", sub: "agentic cycle" },
      { kind: "OUTPUT", label: "Vendor Report", sub: "scores & insights" },
    ],
    orchestrator: "Multi-step Agentic Loop",
    github: "https://github.com/Issa-Al-Alali",
  },
  {
    id: "dag_news_etl",
    title: "News ETL Pipeline",
    tag: "Data Engineering",
    description:
      "Robust data engineering pipeline for ingesting, processing, and indexing news data using the Bronze-Silver-Gold medallion architecture pattern.",
    highlights: [
      "Bronze → Silver → Gold layers",
      "Apache Airflow orchestration",
      "ElasticSearch indexing",
    ],
    architecture: [
      { kind: "SOURCE", label: "News Sources", sub: "raw ingestion" },
      { kind: "BRONZE", label: "Raw Layer", sub: "localstack / mysql" },
      { kind: "SILVER", label: "Clean Layer", sub: "transform & dedupe" },
      { kind: "GOLD", label: "Curated Layer", sub: "mongodb aggregates" },
      { kind: "INDEX", label: "ElasticSearch", sub: "search serving" },
    ],
    orchestrator: "Apache Airflow",
    github: "https://github.com/Issa-Al-Alali",
  },
  {
    id: "dag_brain_mri",
    title: "Brain Tumor Detection Models",
    tag: "Deep Learning",
    description:
      "Computer vision system for MRI classification, comparing a custom CNN baseline against a fine-tuned ResNet50 model built with PyTorch.",
    highlights: [
      "ResNet50 fine-tuning",
      "Custom CNN baseline",
      "PyTorch training pipeline",
    ],
    architecture: [
      { kind: "SOURCE", label: "MRI Dataset", sub: "image tensors" },
      { kind: "PREPROC", label: "Augmentation", sub: "normalize / crop" },
      { kind: "TRAIN", label: "Model Train", sub: "cnn vs resnet50" },
      { kind: "FRAMEWORK", label: "PyTorch", sub: "eval & ckpt" },
      { kind: "SERVE", label: "Classification", sub: "tumor detection" },
    ],
    orchestrator: "PyTorch Pipeline",
    github: "https://github.com/Issa-Al-Alali",
  },
];

const FeaturedProjects = () => {
  return (
    <section id="featured" className="section featured-projects">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">04 / Architecture</span>
          <h2 className="section-title">Featured Data &amp; AI Pipelines</h2>
          <p className="section-subtitle">
            Selected end-to-end systems illustrated as asset-lineage DAGs.
          </p>
        </div>

        <div className="featured-grid">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="featured-card"
              data-aos="fade-up"
              data-aos-delay={60 * index}
            >
              <div className="featured-card-header">
                <div className="featured-meta-row">
                  <span className="featured-dag-id">{project.id}</span>
                  <span className="featured-tag">{project.tag}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <div className="arch-canvas">
                <div className="arch-canvas-bar">
                  <span className="arch-label">
                    <i className="fas fa-project-diagram"></i>
                    lineage_graph
                  </span>
                  <span className="arch-orchestrator">
                    <span className="arch-run-dot"></span>
                    {project.orchestrator}
                  </span>
                </div>

                <div className="arch-flow">
                  {project.architecture.map((step, i) => (
                    <React.Fragment key={step.label}>
                      <div className="dag-node">
                        <div className="dag-node-kind">{step.kind}</div>
                        <div className="dag-node-body">
                          <strong>{step.label}</strong>
                          <span>{step.sub}</span>
                        </div>
                      </div>
                      {i < project.architecture.length - 1 && (
                        <div className="dag-edge" aria-hidden="true">
                          <span className="dag-edge-line"></span>
                          <i className="fas fa-chevron-right"></i>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="featured-card-footer">
                <div className="featured-highlights">
                  {project.highlights.map((h) => (
                    <span key={h} className="featured-highlight-pill">
                      {h}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-compact"
                >
                  <i className="fab fa-github"></i>
                  View Repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
