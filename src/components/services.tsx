import React from "react";
import type { Service } from "../types";
import { ScrollAnimation } from "./ScrollAnimation";

interface ServicesProps {
  data?: Service[];
}

export const Services: React.FC<ServicesProps> = ({ data }) => {
  return (
    <div id="services" className="text-center">
      <div className="container">
        <ScrollAnimation animationType="fadeInUp" delay={0.1}>
          <div className="section-title">
            <h2>Nos Activités</h2>
            <p>
              Des solutions de distribution de proximité adaptées aux besoins du quotidien.
            </p>
          </div>
        </ScrollAnimation>
        <div className="row">
          {data
            ? data.map((d, i) => {
                const isLastService = i === data.length - 1;
                return (
                  <ScrollAnimation
                    key={`${d.name}-${i}`}
                    animationType="fadeInUp"
                    delay={0.1 * (i + 1)}
                    className={isLastService ? "col-md-4 col-md-offset-4" : "col-md-4"}
                  >
                    <i className={d.icon}></i>
                    <div className="service-desc">
                      <h3>{d.name}</h3>
                      <p>{d.text}</p>
                    </div>
                  </ScrollAnimation>
                );
              })
            : "loading"}
        </div>
      </div>
    </div>
  );
};
