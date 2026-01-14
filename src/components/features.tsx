import React from "react";
import type { Feature } from "../types";
import { ScrollAnimation } from "./ScrollAnimation";

interface FeaturesProps {
  data?: Feature[];
}

export const Features: React.FC<FeaturesProps> = ({ data }) => {
  return (
    <div id="features" className="text-center">
      <div className="container">
        <ScrollAnimation animationType="fadeInUp" delay={0.1}>
          <div className="col-md-10 col-md-offset-1 section-title">
            <h2>Pourquoi Proxy Market</h2>
          </div>
        </ScrollAnimation>
        
        {/* Section Image + Texte descriptif */}
        <div className="row features-intro-section">
          <ScrollAnimation animationType="fadeInLeft" delay={0.2} className="col-md-6 col-sm-12 features-image-container">
            <img 
              src={encodeURI("/img/fonts/Proxy-Group.jpeg")} 
              alt="Proxy Market" 
              className="features-intro-image"
            />
          </ScrollAnimation>
          <ScrollAnimation animationType="fadeInRight" delay={0.3} className="col-md-6 col-sm-12 features-text-container">
            <div className="features-description">
              <p>
                Dans de nombreuses zones urbaines, l'accès régulier aux produits alimentaires de première nécessité demeure un véritable défi.
              </p>
              <p>
                Proxy Market a été créé pour y répondre en rapprochant les produits essentiels des consommateurs à travers un réseau de kiosques de proximité organisés et structurés.
              </p>
              <p>
                En combinant distribution locale, modèle de franchise et solutions numériques, l'entreprise facilite l'approvisionnement, la gestion des points de vente et les transactions, tout en favorisant des opportunités entrepreneuriales durables.
              </p>
            </div>
          </ScrollAnimation>
        </div>

        {/* Section des icônes */}
        <div className="row features-icons-section">
          {data
            ? data.map((d, i) => (
                <ScrollAnimation 
                  key={`${d.title}-${i}`} 
                  animationType="fadeInUp" 
                  delay={0.1 * (i + 1)}
                  className="col-xs-12 col-sm-6 col-md-3"
                >
                  <div className="feature-card">
                    <div className="feature-icon-container">
                      <i className={d.icon}></i>
                    </div>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                </ScrollAnimation>
              ))
            : "Loading..."}
        </div>
      </div>
    </div>
  );
};
