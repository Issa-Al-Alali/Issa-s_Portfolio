import React, { useState, useEffect } from "react";
import "./Projects.css";

const LANG_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  "C#": "#178600",
  Java: "#b07219",
  Shell: "#89e051",
};

const formatDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const githubUsername = "Issa-Al-Alali";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=pushed&per_page=100`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        const filteredProjects = data.filter((repo) => !repo.fork).slice(0, 6);
        setProjects(filteredProjects);
      } catch (err) {
        console.error("Error fetching GitHub projects:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [githubUsername]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <span className="section-tag">05 / Open Source</span>
          <h2 className="section-title">Latest GitHub Repositories</h2>
          <p className="section-subtitle">
            Synced live from GitHub, sorted by most recently pushed activity.
          </p>
        </div>

        {loading && (
          <div className="projects-grid">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="project-card skeleton-card">
                <div className="image-skeleton skeleton-fill"></div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="projects-fallback">
            <i className="fab fa-github"></i>
            <p>
              GitHub API rate limit reached or temporarily unavailable. Browse
              all repositories directly on GitHub.
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="projects-grid">
            {projects.map((project, index) => {
              const langColor = LANG_COLORS[project.language] || "#22d3ee";
              return (
                <article
                  key={project.id}
                  className="project-card"
                  data-aos="fade-up"
                  data-aos-delay={50 * index}
                >
                  <div className="project-content">
                    <div className="project-header">
                      <i className="fas fa-book-bookmark project-icon"></i>
                      <h3>{project.name.replace(/[-_]/g, " ")}</h3>
                    </div>

                    <p>
                      {project.description ||
                        "Open-source engineering repository on GitHub."}
                    </p>

                    {project.topics?.length > 0 && (
                      <div className="project-tags">
                        {project.topics.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="project-footer">
                    <div className="project-stats">
                      {project.language && (
                        <span className="repo-stat">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: langColor }}
                          ></span>
                          {project.language}
                        </span>
                      )}
                      <span className="repo-stat">
                        <i className="far fa-star"></i>
                        {project.stargazers_count}
                      </span>
                      <span className="repo-stat">
                        {formatDate(project.pushed_at)}
                      </span>
                    </div>

                    <div className="project-links">
                      <a
                        href={project.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repo-link"
                      >
                        Source <i className="fas fa-arrow-up-right-from-square"></i>
                      </a>
                      {project.homepage && (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="repo-link live"
                        >
                          Live <i className="fas fa-external-link-alt"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="more-projects-container">
          <a
            href="https://github.com/Issa-Al-Alali"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <i className="fab fa-github"></i>
            Explore All Repositories on GitHub
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
