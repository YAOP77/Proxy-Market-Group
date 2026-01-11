import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavigationProps {
  // Props can be added here if needed in the future
}

export const Navigation: React.FC<NavigationProps> = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("header");

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const headerHeight = document.getElementById("header")?.offsetHeight || 0;
      
      // Si on est en haut de la page ou dans la section header
      if (scrollPosition < headerHeight * 0.5) {
        setActiveSection("header");
        return;
      }

      // Vérifier les autres sections
      const sections = ["features", "about", "services", "portfolio", "contact"];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const offset = 100; // Offset pour déclencher avant d'arriver à la section
          
          if (rect.top <= offset && rect.bottom >= offset) {
            setActiveSection(section);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Appel initial pour définir la section active au chargement

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHomePage]);

  return (
    <nav id="menu" className="navbar navbar-default navbar-fixed-top">
      <div className="container">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle collapsed"
            data-toggle="collapse"
            data-target="#bs-example-navbar-collapse-1"
          >
            {" "}
            <span className="sr-only">Toggle navigation</span>{" "}
            <span className="icon-bar"></span>{" "}
            <span className="icon-bar"></span>{" "}
            <span className="icon-bar"></span>{" "}
          </button>
          <Link className="navbar-brand" to="/">
            <img 
              src="/img/logo/Logo-Proxy-Market-Group.png" 
              alt="Proxy Market Group" 
              style={{ height: "50px", maxWidth: "250px", objectFit: "contain" }}
            />
          </Link>{" "}
        </div>

        <div
          className="collapse navbar-collapse"
          id="bs-example-navbar-collapse-1"
        >
          <ul className="nav navbar-nav navbar-right">
            {isHomePage ? (
              <>
                <li className={activeSection === "header" ? "active" : ""}>
                  <a href="#header" className="page-scroll">
                    Accueil
                  </a>
                </li>
                <li className={activeSection === "features" ? "active" : ""}>
                  <a href="#features" className="page-scroll nav-special-link">
                    Pourquoi Proxy Market
                  </a>
                </li>
                <li className={activeSection === "about" ? "active" : ""}>
                  <a href="#about" className="page-scroll">
                    À propos
                  </a>
                </li>
                <li className={activeSection === "services" ? "active" : ""}>
                  <a href="#services" className="page-scroll">
                    Nos Activités
                  </a>
                </li>
                <li className={activeSection === "portfolio" ? "active" : ""}>
                  <a href="#portfolio" className="page-scroll">
                    Notre réseau
                  </a>
                </li>
                <li className={activeSection === "contact" ? "active" : ""}>
                  <a href="#contact" className="page-scroll">
                    Contact
                  </a>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/">Accueil</Link>
                </li>
                <li>
                  <Link to="/#features">Pourquoi Proxy Market</Link>
                </li>
                <li>
                  <Link to="/about">À propos</Link>
                </li>
                <li>
                  <Link to="/services">Nos Activités</Link>
                </li>
                <li>
                  <Link to="/portfolio">Notre réseau</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
