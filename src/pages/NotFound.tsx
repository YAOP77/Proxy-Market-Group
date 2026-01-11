import React from "react";
import { Link } from "react-router-dom";

export const NotFound: React.FC = () => {
  return (
    <div className="container" style={{ paddingTop: "150px", paddingBottom: "100px", textAlign: "center" }}>
      <div className="row">
        <div className="col-md-12">
          <h1 style={{ fontSize: "120px", fontWeight: "bold", color: "#04b05d" }}>404</h1>
          <h2 style={{ marginBottom: "30px" }}>Page Non Trouvée</h2>
          <p style={{ fontSize: "18px", marginBottom: "40px" }}>
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Link to="/" className="btn btn-custom btn-lg">
            Retour à l'Accueil
          </Link>
        </div>
      </div>
    </div>
  );
};
