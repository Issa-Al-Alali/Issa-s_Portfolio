import { useEffect, useState } from "react";

/* index.html applies the saved theme to <body> before first paint. */
const useApp = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setTheme(document.body.dataset.theme || "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.body.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // storage blocked: the choice simply lasts for this visit
    }
    setTheme(next);
  };

  useEffect(() => {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          navLinks.forEach((link) => {
            const on = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", on);
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-35% 0px -64% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return { theme, toggleTheme };
};

export default useApp;
