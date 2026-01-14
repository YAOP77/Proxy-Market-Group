import React from "react";
import { ScrollAnimation } from "./ScrollAnimation";

interface GalleryProps {
  data?: unknown;
}

const reseauImages = [
  { src: "/img/Reseau/Devlivery-Proxy.jpg", title: "Livraison Proxy" },
  { src: "/img/Reseau/Devlivery-Proxy2.jpg", title: "Service de livraison" },
  { src: `/img/Reseau/${encodeURIComponent("Franchise#.jpeg")}`, title: "Franchise Proxy Market" },
  { src: "/img/Reseau/Franchise2.jpeg", title: "Point de vente franchise" },
  { src: "/img/Reseau/Franchiser.jpeg", title: "Kiosque de proximité" },
  { src: "/img/Reseau/Livreur1.jpeg", title: "Équipe de livraison" },
];

export const Gallery: React.FC<GalleryProps> = () => {
  return (
    <div id="portfolio" className="text-center">
      <div className="container">
        <ScrollAnimation animationType="fadeInUp" delay={0.1}>
          <div className="section-title">
            <h2>Notre réseau en images</h2>
            <p>
              Un aperçu de nos kiosques, de nos opérations et de notre organisation sur le terrain.
            </p>
          </div>
        </ScrollAnimation>
        <div className="portfolio-grid">
          {reseauImages.map((image, i) => (
            <ScrollAnimation
              key={`reseau-${i}`}
              animationType="scaleIn"
              delay={0.05 * (i + 1)}
              className="portfolio-item"
            >
              <div className="hover-bg">
                <a href={image.src} title={image.title} data-lightbox-gallery="gallery1">
                  <div className="hover-text">
                    <h4>{image.title}</h4>
                  </div>
                  <img src={image.src} className="img-responsive" alt={image.title} />
                </a>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
};
