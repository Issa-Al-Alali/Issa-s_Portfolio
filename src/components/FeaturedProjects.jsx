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
    <section id="featured" className="arch">
      <header className="arch-header container">
        <span className="section-tag" data-quiet="0.95">04 / Architecture</span>
        <h2 className="display" data-split data-quiet="0.8">
          Featured Data &amp; AI Pipelines
        </h2>
        <p className="arch-intro" data-quiet="0.95">
          Selected end-to-end systems illustrated as asset-lineage DAGs.
        </p>
      </header>

      {featuredProjects.map((project) => (
        <article key={project.id} className="arch-project">
          <div className="arch-stage container">
            <div className="arch-copy" data-quiet="0.95">
              <p className="arch-meta">
                <span className="arch-tag">{project.tag}</span>
                <span>{project.id}</span>
              </p>
              <h3>{project.title}</h3>
              <p className="arch-description">{project.description}</p>
              <ul className="arch-highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                aria-label={`View Repository: ${project.title}`}
                data-magnetic
              >
                <i className="fab fa-github" aria-hidden="true"></i>
                View Repository
              </a>
            </div>

            {/* Particles build each step of the pipeline in this space. */}
            <div className="arch-figure" aria-hidden="true"></div>

            <div className="arch-lineage" data-quiet="0.6">
              <p className="arch-bar">
                <span>lineage_graph</span>
                <span>{project.orchestrator}</span>
              </p>
              <div className="arch-track">
                <span className="arch-rail" aria-hidden="true"></span>
                <ol className="arch-nodes">
                {project.architecture.map((step) => (
                  <li key={step.label} className="arch-node">
                    <span className="arch-kind">{step.kind}</span>
                    <strong>{step.label}</strong>
                    <span className="arch-sub">{step.sub}</span>
                  </li>
                ))}
                </ol>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default FeaturedProjects;
