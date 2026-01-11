import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/navigation";
import { Home } from "./pages/Home";
import { AboutPage } from "./pages/About";
import { ServicesPage } from "./pages/Services";
import { PortfolioPage } from "./pages/Portfolio";
import { ContactPage } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
import JsonData from "./data/data.json";
import SmoothScroll from "smooth-scroll";
import type { LandingPageData } from "./types";
import "./App.css";

export const scroll = new SmoothScroll('a[href*="#"]', {
  speed: 1000,
  speedAsDuration: true,
});

const App: React.FC = () => {
  const [landingPageData, setLandingPageData] = useState<LandingPageData>({} as LandingPageData);
  
  useEffect(() => {
    setLandingPageData(JsonData as LandingPageData);
  }, []);

  return (
    <Router>
      <div>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home data={landingPageData} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
