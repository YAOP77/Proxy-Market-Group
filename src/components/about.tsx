import React from "react";
import type { AboutData } from "../types";
import { ScrollAnimation } from "./ScrollAnimation";

interface AboutProps {
  data?: AboutData;
}

export const About: React.FC<AboutProps> = ({ data }) => {
  return (
    <div id="about">
      <div className="container">
        <div className="row">
          <ScrollAnimation animationType="fadeInLeft" delay={0.2} className="col-xs-12 col-md-6">
            <div className="about-text">
              <ScrollAnimation animationType="fadeInUp" delay={0.1}>
                <h2>À Propos de Nous</h2>
              </ScrollAnimation>
              <ScrollAnimation animationType="fadeInUp" delay={0.2}>
                <p style={{ whiteSpace: "pre-line" }}>{data ? data.paragraph : "loading..."}</p>
              </ScrollAnimation>
              <ScrollAnimation animationType="fadeInUp" delay={0.3}>
                <h3>Pourquoi Nous Choisir ?</h3>
              </ScrollAnimation>
              <div className="list-style">
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {data
                      ? data.Why.map((d, i) => (
                          <ScrollAnimation key={`${d}-${i}`} animationType="fadeInLeft" delay={0.1 * (i + 4)}>
                            <li>{d}</li>
                          </ScrollAnimation>
                        ))
                      : "loading"}
                  </ul>
                </div>
                <div className="col-lg-6 col-sm-6 col-xs-12">
                  <ul>
                    {data
                      ? data.Why2.map((d, i) => (
                          <ScrollAnimation key={`${d}-${i}`} animationType="fadeInRight" delay={0.1 * (i + 4)}>
                            <li> {d}</li>
                          </ScrollAnimation>
                        ))
                      : "loading"}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animationType="fadeInRight" delay={0.3} className="col-xs-12 col-md-6">
            <img src="img/fonts/Noura-Aye-Proxy.jpg" className="img-responsive" alt="À Propos de Proxy Market Group" />
          </ScrollAnimation>
        </div>
      </div>
    </div>
  );
};
