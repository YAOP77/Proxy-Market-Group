import React from "react";
import type { AboutData } from "../types";
import JsonData from "../data/data.json";

export const AboutPage: React.FC = () => {
  const aboutData: AboutData = JsonData.About;

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "50px" }}>
      <div className="row">
        <div className="col-xs-12 col-md-6">
          <div className="about-text">
            <h2>À Propos de Nous</h2>
            <p style={{ whiteSpace: "pre-line" }}>{aboutData.paragraph}</p>
            <h3>Pourquoi Nous Choisir ?</h3>
            <div className="list-style">
              <div className="col-lg-6 col-sm-6 col-xs-12">
                <ul>
                  {aboutData.Why.map((item, i) => (
                    <li key={`why-${i}`}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-6 col-sm-6 col-xs-12">
                <ul>
                  {aboutData.Why2.map((item, i) => (
                    <li key={`why2-${i}`}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xs-12 col-md-6">
          <img src="img/fonts/Noura-Aye-Proxy.jpg" className="img-responsive" alt="À propos de Proxy Market Group" />
        </div>
      </div>
    </div>
  );
};
