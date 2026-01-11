import React from "react";
import type { Service } from "../types";
import JsonData from "../data/data.json";

export const ServicesPage: React.FC = () => {
  const services: Service[] = JsonData.Services;

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "50px" }}>
      <div className="row">
        <div className="col-md-12">
          <div className="section-title text-center">
            <h2>Nos Activités</h2>
            <p>
              Des solutions de distribution de proximité adaptées aux besoins du quotidien.
            </p>
          </div>
        </div>
      </div>
      <div className="row" style={{ marginTop: "50px" }}>
        {services.map((service, i) => (
          <div key={`${service.name}-${i}`} className="col-md-4" style={{ marginBottom: "40px" }}>
            <div className="service-item text-center">
              <i className={service.icon} style={{ fontSize: "48px", marginBottom: "20px", color: "#04b05d" }}></i>
              <div className="service-desc">
                <h3 style={{ marginBottom: "15px" }}>{service.name}</h3>
                <p>{service.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
