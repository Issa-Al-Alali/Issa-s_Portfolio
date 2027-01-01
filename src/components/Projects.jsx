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
    <section id="projects" className="repos">
      <header className="repos-header container">
        <span className="section-tag" data-quiet="0.95">05 / Open Source</span>
        <h2 className="display" data-split data-quiet="0.95">
          Latest GitHub Repositories
        </h2>
        <p className="repos-intro" data-quiet="0.95">
          Synced live from GitHub, sorted by most recently pushed activity.
        </p>
      </header>

      <div className="container">
        {loading && (
          <div className="repos-grid" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="repo is-loading"></div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="repos-fallback">
            <i className="fab fa-github" aria-hidden="true"></i>
            <p>
              GitHub API rate limit reached or temporarily unavailable. Browse
              all repositories directly on GitHub.
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="repos-grid">
            {projects.map((project) => (
              <article key={project.id} className="repo">
                <h3>{project.name.replace(/[-_]/g, " ")}</h3>
                <p className="repo-description">
                  {project.description ||
                    "Open-source engineering repository on GitHub."}
                </p>

                {project.topics?.length > 0 && (
                  <p className="repo-topics">
                    {project.topics.slice(0, 4).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </p>
                )}

                <div className="repo-footer">
                  <div className="repo-stats">
                    {project.language && (
                      <span>
                        <span
                          className="lang-dot"
                          style={{
                            backgroundColor:
                              LANG_COLORS[project.language] || "currentColor",
                          }}
                        ></span>
                        {project.language}
                      </span>
                    )}
                    <span>
                      <i className="far fa-star" aria-hidden="true"></i>{" "}
                      {project.stargazers_count}
                    </span>
                    <span>{formatDate(project.pushed_at)}</span>
                  </div>

                  <div className="repo-links">
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repo-live"
                        aria-label={`Live: ${project.name}`}
                      >
                        Live{" "}
                        <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                      </a>
                    )}
                    <a
                      href={project.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-source"
                      aria-label={`Source: ${project.name}`}
                    >
                      Source{" "}
                      <i
                        className="fas fa-arrow-up-right-from-square"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="repos-more">
          <a
            href="https://github.com/Issa-Al-Alali"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            data-magnetic
          >
            <i className="fab fa-github" aria-hidden="true"></i>
            Explore All Repositories on GitHub
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
