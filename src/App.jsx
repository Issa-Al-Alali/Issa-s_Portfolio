import React from "react";
import useApp from "./useApp";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import FeaturedProjects from "./components/FeaturedProjects";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Scene from "./components/Scene";
import Cursor from "./components/Cursor";

function App() {
  const { theme, toggleTheme } = useApp();

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Scene theme={theme} />
      <Cursor />
      <ScrollProgress />
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
