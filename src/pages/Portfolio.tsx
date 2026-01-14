import React from "react";

const reseauImages = [
  { src: "/img/Reseau/Devlivery-Proxy.jpg", title: "Livraison Proxy" },
  { src: "/img/Reseau/Devlivery-Proxy2.jpg", title: "Service de livraison" },
  { src: `/img/Reseau/${encodeURIComponent("Franchise#.jpeg")}`, title: "Franchise Proxy Market" },
  { src: "/img/Reseau/Franchise2.jpeg", title: "Point de vente franchise" },
  { src: "/img/Reseau/Franchiser.jpeg", title: "Kiosque de proximité" },
  { src: "/img/Reseau/Livreur1.jpeg", title: "Équipe de livraison" },
];

export const PortfolioPage: React.FC = () => {
  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "50px" }}>
      <div className="section-title text-center">
        <h2>Notre réseau en images</h2>
        <p>
          Un aperçu de nos kiosques, de nos opérations et de notre organisation sur le terrain.
        </p>
      </div>
      <div className="portfolio-grid" style={{ marginTop: "50px" }}>
        {reseauImages.map((image, i) => (
          <div key={`reseau-${i}`} className="portfolio-item">
            <div className="hover-bg">
              <a href={image.src} title={image.title} data-lightbox-gallery="gallery1">
                <div className="hover-text">
                  <h4>{image.title}</h4>
                </div>
                <img src={image.src} className="img-responsive" alt={image.title} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
