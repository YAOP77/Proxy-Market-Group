import React, { useState, useEffect } from "react";
import { ScrollAnimation } from "./ScrollAnimation";

const workImages = [
  "/img/work/Suivie.jpeg",
  "/img/work/create-franchise.jpeg",
  "/img/work/Franchiser.jpeg",
  "/img/work/nouvelle-franchiser.jpeg",
  "/img/work/Acc-produit.jpeg",
];

const franchiseCards = [
  {
    title: "Installation du kiosque",
    icon: "fa fa-building",
    points: ["Kiosque équipé", "Emplacement défini"]
  },
  {
    title: "Approvisionnement et organisation",
    icon: "fa fa-truck",
    points: ["Produits essentiels", "Approvisionnement régulier", "Gestion structurée"]
  },
  {
    title: "Accompagnement du franchisé",
    icon: "fa fa-life-ring",
    points: ["Formation initiale", "Suivi opérationnel"]
  },
  {
    title: "Outils numériques intégrés",
    icon: "fa fa-mobile-phone",
    points: ["Systèmes de commande", "Solutions de paiement"]
  }
];

export const Franchise: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % workImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="franchise" style={{ backgroundColor: "#04b05d", padding: "100px 0" }}>
      <div className="container">
        <ScrollAnimation animationType="fadeInUp" delay={0.1}>
          <div className="section-title text-center">
            <h2 style={{ color: "#fff" }}>Devenir franchisé Proxy Market</h2>
            <p style={{ fontSize: "16px", color: "#fff", fontWeight: "300", marginTop: "15px" }}>
              Rejoignez un réseau de distribution de proximité structuré et accompagné.
            </p>
            <div style={{ width: "60px", height: "1px", backgroundColor: "rgba(255, 255, 255, 0.5)", margin: "20px auto" }}></div>
          </div>
        </ScrollAnimation>

        {/* Description en haut */}
        <ScrollAnimation animationType="fadeInUp" delay={0.2}>
          <div style={{ marginTop: "50px", marginBottom: "50px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#fff", marginBottom: "20px", textAlign: "center" }}>
              Proxy Market propose un modèle de franchise permettant d'exploiter un kiosque de proximité intégré à un réseau de distribution structuré.
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#fff", marginBottom: "20px", textAlign: "center" }}>
              Le franchisé accède à un cadre opérationnel défini, comprenant l'installation du kiosque, les équipements nécessaires, l'approvisionnement en produits et un accompagnement dans la prise en main et la gestion de l'activité.
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#fff", textAlign: "center" }}>
              Les conditions d'accès au programme sont précisées lors de la prise de contact, afin d'évaluer le projet et d'assurer une intégration adaptée au réseau.
            </p>
          </div>
        </ScrollAnimation>

        {/* Row avec cards à gauche et carrousel à droite */}
        <div className="row" style={{ marginTop: "40px", alignItems: "flex-start" }}>
          {/* Colonne gauche - Cartes */}
          <div className="col-md-6" style={{ height: "500px" }}>
            <div className="row" style={{ height: "100%", margin: 0, display: "flex", flexWrap: "wrap" }}>
              {franchiseCards.map((card, index) => (
                <div
                  key={index}
                  style={{ 
                    display: "flex", 
                    padding: "0 6px", 
                    height: "50%",
                    marginBottom: "0",
                    flex: "0 0 50%",
                    maxWidth: "50%",
                    minWidth: "50%",
                    width: "50%",
                    boxSizing: "border-box"
                  }}
                >
                  <div style={{ width: "100%", display: "flex", flexDirection: "column" }}>
                    <ScrollAnimation
                      animationType="fadeInLeft"
                      delay={0.3 + index * 0.1}
                    >
                      <div className="feature-card" style={{ 
                      marginBottom: "12px", 
                      padding: "15px 12px", 
                      border: "1px solid #fff", 
                      backgroundColor: "transparent",
                      height: "calc(100% - 12px)",
                      minHeight: "calc(100% - 12px)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      width: "100%",
                      boxSizing: "border-box"
                    }}>
                      <div
                        className="feature-icon-container"
                        style={{
                          marginBottom: "10px",
                          border: "2px solid rgba(255, 255, 255, 0.8)",
                          backgroundColor: "rgba(255, 255, 255, 0.1)",
                          width: "50px",
                          height: "50px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.3s ease",
                          flexShrink: 0
                        }}
                      >
                        <i className={card.icon} style={{ color: "#fff", fontSize: "22px" }}></i>
                      </div>
                      <h3 style={{ fontSize: "14px", marginBottom: "12px", color: "#fff", lineHeight: "1.3", flexShrink: 0, minHeight: "36px" }}>{card.title}</h3>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0, flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
                        {card.points.map((point, pointIndex) => (
                          <li
                            key={pointIndex}
                            style={{
                              marginBottom: "4px",
                              fontSize: "12px",
                              color: "#fff",
                              display: "flex",
                              alignItems: "flex-start",
                              flexShrink: 0
                            }}
                          >
                            <i
                              className="fa fa-check"
                              style={{
                                color: "#fff",
                                marginRight: "6px",
                                marginTop: "2px",
                                fontSize: "10px",
                                flexShrink: 0
                              }}
                            ></i>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollAnimation>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite - Carrousel d'images */}
          <div className="col-md-6">
            <ScrollAnimation animationType="fadeInRight" delay={0.2}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "500px",
                  overflow: "hidden",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.35)"
                }}
              >
                {workImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Franchise ${index + 1}`}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: index === currentImageIndex ? 1 : 0,
                      transition: "opacity 0.5s ease-in-out"
                    }}
                  />
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </div>

        {/* Bouton CTA - juste en bas des deux colonnes */}
        <ScrollAnimation animationType="fadeInUp" delay={0.6}>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a
              href="https://api.whatsapp.com/send?phone=22585440808"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-custom btn-lg"
              style={{
                backgroundColor: "transparent",
                color: "#fff",
                padding: "14px 48px",
                fontSize: "15px",
                fontWeight: "500",
                borderRadius: "4px",
                textTransform: "none",
                border: "2px solid #fff",
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-block",
                letterSpacing: "0.5px",
                transition: "all 0.3s ease",
                lineHeight: "1.5"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fff";
                e.currentTarget.style.color = "#04b05d";
                e.currentTarget.style.borderColor = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.borderColor = "#fff";
              }}
            >
              Nous contacter pour devenir franchisé
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
};
