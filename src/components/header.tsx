import React from "react";
import type { HeaderData } from "../types";
import { ImageSlider } from "./ImageSlider";
import { ScrollAnimation } from "./ScrollAnimation";

interface HeaderProps {
  data?: HeaderData;
}

// Ordre des images : 1 -> Proxy.jpg, 2 -> Devlivery-Proxy2.jpg, 3 -> images.jpeg
const sliderImages = [
  "/img/fonts/Proxy.jpg",
  "/img/fonts/Devlivery-Proxy2.jpg",
  "/img/fonts/images.jpeg",
];

export const Header: React.FC<HeaderProps> = ({ data }) => {
  return (
    <header id="header">
      <div className="intro">
        <ImageSlider images={sliderImages} interval={4000} />
        <div className="overlay">
          <div className="container">
            <div className="row">
              <div className="col-md-10 col-md-offset-1 intro-text">
                <ScrollAnimation animationType="fadeInUp" delay={0.3} threshold={0}>
                  <h1>
                    {data ? data.title.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < data.title.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    )) : "Loading"}
                    <span></span>
                  </h1>
                </ScrollAnimation>
                <ScrollAnimation animationType="fadeInUp" delay={0.5} threshold={0}>
                  <p>{data ? data.paragraph : "Loading"}</p>
                </ScrollAnimation>
                <ScrollAnimation animationType="fadeInUp" delay={0.7} threshold={0}>
                  <a
                    href="#features"
                    className="btn btn-custom btn-lg page-scroll"
                  >
                    En Savoir Plus
                  </a>
                </ScrollAnimation>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
