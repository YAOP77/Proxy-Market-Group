import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavigationProps {
  // Props can be added here if needed in the future
}

export const Navigation: React.FC<NavigationProps> = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("header");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Gérer l'ouverture/fermeture du menu mobile
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Fermer le menu quand on clique sur un lien
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Fermer le menu quand on change de page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Fermer le menu quand on clique en dehors sur mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const menu = document.getElementById("menu");
      const toggleButton = menu?.querySelector(".navbar-toggle");
      const collapseMenu = document.getElementById("bs-example-navbar-collapse-1");
      
      if (
        isMenuOpen &&
        menu &&
        collapseMenu &&
        toggleButton &&
        !menu.contains(target) &&
        !toggleButton.contains(target)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isHomePage) return;

    // Liste des sections à observer
    const sections = [
      { id: "header", name: "header" },
      { id: "features", name: "features" },
      { id: "about", name: "about" },
      { id: "services", name: "services" },
      { id: "portfolio", name: "portfolio" },
      { id: "franchise", name: "franchise" },
      { id: "contact", name: "contact" }
    ];

    const triggerOffset = 150; // Offset depuis le haut de la fenêtre
    let lastActiveSection = "header";

    // Fonction pour déterminer la section active
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

      // Si on est en haut de la page
      if (scrollPosition < 50) {
        if (lastActiveSection !== "header") {
          lastActiveSection = "header";
          setActiveSection("header");
        }
        return;
      }

      // Trouver la section active
      let bestMatch = { section: "header", distance: Infinity };
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        
        if (element) {
          const rect = element.getBoundingClientRect();
          const distanceToTrigger = Math.abs(rect.top - triggerOffset);
          
          // La section est candidate si son bas est visible ou si elle n'est pas trop passée
          if ((rect.bottom > 0 || rect.top > -200) && distanceToTrigger < bestMatch.distance) {
            bestMatch = { section: section.name, distance: distanceToTrigger };
          }
        }
      }
      
      if (bestMatch.section !== lastActiveSection) {
        lastActiveSection = bestMatch.section;
        setActiveSection(bestMatch.section);
      }
    };

    // Utiliser un polling pour vérifier la position de scroll régulièrement
    // C'est plus fiable que les événements scroll qui peuvent être interceptés
    const scrollInterval = setInterval(() => {
      updateActiveSection();
    }, 100);

    // Écouter aussi les événements scroll au cas où
    const handleScrollEvent = () => {
      updateActiveSection();
    };

    window.addEventListener("scroll", handleScrollEvent, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    // Appel initial après un délai pour s'assurer que le DOM est prêt
    setTimeout(() => {
      updateActiveSection();
    }, 500);

    return () => {
      clearInterval(scrollInterval);
      window.removeEventListener("scroll", handleScrollEvent);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHomePage]);

  return (
    <nav id="menu" className="navbar navbar-default navbar-fixed-top">
      <div className="container">
        <div className="navbar-header">
          <button
            type="button"
            className={`navbar-toggle ${isMenuOpen ? "" : "collapsed"}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="bs-example-navbar-collapse-1"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <Link className="navbar-brand" to="/" onClick={closeMenu}>
            <img 
              src="/img/logo/Logo-Proxy-Market-Group.png" 
              alt="Proxy Market Group" 
              style={{ height: "50px", maxWidth: "250px", objectFit: "contain" }}
            />
          </Link>
        </div>

        <div
          className={`navbar-collapse collapse ${isMenuOpen ? "in" : ""}`}
          id="bs-example-navbar-collapse-1"
        >
          <ul className="nav navbar-nav navbar-right">
            {isHomePage ? (
              <>
                <li className={activeSection === "header" ? "active" : ""}>
                  <a href="#header" className="page-scroll" onClick={closeMenu}>
                    Accueil
                  </a>
                </li>
                <li className={activeSection === "features" ? "active" : ""}>
                  <a href="#features" className="page-scroll nav-special-link" onClick={closeMenu}>
                    Pourquoi Proxy Market
                  </a>
                </li>
                <li className={activeSection === "about" ? "active" : ""}>
                  <a href="#about" className="page-scroll" onClick={closeMenu}>
                    À propos
                  </a>
                </li>
                <li className={activeSection === "services" ? "active" : ""}>
                  <a href="#services" className="page-scroll" onClick={closeMenu}>
                    Nos Activités
                  </a>
                </li>
                <li className={activeSection === "portfolio" ? "active" : ""}>
                  <a href="#portfolio" className="page-scroll" onClick={closeMenu}>
                    Notre réseau
                  </a>
                </li>
                <li className={activeSection === "franchise" ? "active" : ""}>
                  <a href="#franchise" className="page-scroll" onClick={closeMenu}>
                    Franchisé
                  </a>
                </li>
                <li className={activeSection === "contact" ? "active" : ""}>
                  <a href="#contact" className="page-scroll" onClick={closeMenu}>
                    Contact
                  </a>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/" onClick={closeMenu}>Accueil</Link>
                </li>
                <li>
                  <Link to="/#features" onClick={closeMenu}>Pourquoi Proxy Market</Link>
                </li>
                <li>
                  <Link to="/about" onClick={closeMenu}>À propos</Link>
                </li>
                <li>
                  <Link to="/services" onClick={closeMenu}>Nos Activités</Link>
                </li>
                <li>
                  <Link to="/portfolio" onClick={closeMenu}>Notre réseau</Link>
                </li>
                <li>
                  <Link to="/#franchise" onClick={closeMenu}>Franchisé</Link>
                </li>
                <li>
                  <Link to="/contact" onClick={closeMenu}>Contact</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
