import React, { useState } from "react";
import "./Certifications.css";

import flaskImage from "../assets/Images/certificates/flaskframework.webp";
import flutterFirebaseImage from "../assets/Images/certificates/FlutterCertification.webp";
import flutterApiImage from "../assets/Images/certificates/Flutter_Api.webp";
import cybersecurityImage from "../assets/Images/certificates/CyberSecurityBootcamp_Cer.webp";
import nodejsImage from "../assets/Images/certificates/NodeJsMasterClass.webp";
import microsoftCer from "../assets/Images/certificates/microsoftCer.webp";
import linkedIn from "../assets/Images/certificates/linkedin.webp";

const certificationsData = [
  {
    image: linkedIn,
    alt: "LinkedIn Certifications",
    title: "LinkedIn Learning Certifications & Badges",
    date: "Profile",
    link: "https://www.linkedin.com/in/issaalalali/",
  },
  {
    image: microsoftCer,
    alt: "Azure Fundamentals Certification",
    title: "Microsoft Azure Fundamentals & Trophies",
    date: "Microsoft Learn",
    link: "https://learn.microsoft.com/en-us/users/issaalalali-9596/credentials/certification/azure-fundamentals?wt.mc_id=certnurture_eml14_email_wwl&tab=credentials-tab",
  },
  {
    image: flaskImage,
    alt: "Flask Framework",
    title: "Python And Flask Framework",
    date: "Feb 20, 2024",
    link: "https://www.udemy.com/certificate/UC-92c5e674-523b-45dd-9f8a-61b36272b7e0/",
  },
  {
    image: flutterFirebaseImage,
    alt: "Flutter & Firebase",
    title: "Flutter & Firebase: Build E-commerce & Admin",
    date: "Jul 14, 2024",
    link: "https://www.udemy.com/certificate/UC-b818914a-4088-48f8-86e4-2c295be48fa2/",
  },
  {
    image: flutterApiImage,
    alt: "Flutter API",
    title: "Flutter Masterclass (Dart, APIs, Firebase & More)",
    date: "Jul 16, 2024",
    link: "https://www.udemy.com/certificate/UC-07623b9a-7e68-4833-ad65-575c496e9c88/",
  },
  {
    image: cybersecurityImage,
    alt: "CyberSecurity Bootcamp",
    title: "CyberSecurity Bootcamp",
    date: "Jul 16, 2024",
    link: "https://www.udemy.com/certificate/UC-870011da-2ea4-4c61-9b43-a5e82560656a/",
  },
  {
    image: nodejsImage,
    alt: "NodeJs Masterclass",
    title: "NodeJs Masterclass (Express, MongoDB, OpenAI)",
    date: "Jul 24, 2024",
    link: "https://www.udemy.com/certificate/UC-ea4117dc-5b14-4916-bf7f-5835fce9462d/",
  },
];

const CertImage = ({ src, alt }) => {
  const [error, setError] = useState(false);
  if (error) return <div className="cert-error">Preview unavailable</div>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setError(true)} />;
};

const Certifications = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedCerts = showAll
    ? certificationsData
    : certificationsData.slice(0, 6);
  const hasMore = certificationsData.length > 6;

  return (
    <section id="certifications" className="certs">
      {/* Desktop: pinned, scrolls sideways. Small screens: a swipeable row. */}
      <div className="certs-gallery">
        <div className="certs-stage">
          <header className="certs-header container">
            <span className="section-tag" data-quiet="0.95">06 / Credentials</span>
            <h2 className="display" data-split data-quiet="0.8">
              Certifications
            </h2>
          </header>

          <div className="certs-view">
            <div className="certs-track">
              {displayedCerts.map((cert) => (
                <article key={cert.title} className="cert">
                  <div className="cert-image">
                    <CertImage src={cert.image} alt={cert.alt} />
                  </div>
                  <div className="cert-copy" data-quiet="0.95">
                    <span className="cert-date">{cert.date}</span>
                    <h3>{cert.title}</h3>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View Credential: ${cert.title}`}
                      >
                        View Credential{" "}
                        <i
                          className="fas fa-arrow-up-right-from-square"
                          aria-hidden="true"
                        ></i>
                      </a>
                    )}
                  </div>
                </article>
              ))}

              {hasMore && (
                <div className="certs-more">
                  <button
                    type="button"
                    className="btn-secondary"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((prev) => !prev)}
                  >
                    {showAll
                      ? "Show Less"
                      : `Show ${certificationsData.length - 6} More`}
                    <i
                      className={`fas fa-chevron-${showAll ? "left" : "right"}`}
                      aria-hidden="true"
                    ></i>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
