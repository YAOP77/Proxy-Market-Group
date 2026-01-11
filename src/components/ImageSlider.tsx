import React, { useState, useEffect, useCallback, useRef } from "react";

interface ImageSliderProps {
  images: string[];
  interval?: number; // en millisecondes
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ 
  images, 
  interval = 4000 
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length === 0 || images.length === 1) return;

    // Réinitialiser le timer à chaque changement de slide
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, interval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [images.length, interval, nextSlide, currentIndex]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="image-slider-container">
      {images.map((image, index) => {
        // Position bottom spécifique pour Devlivery-Proxy2.jpg
        const isDevliveryImage = image.includes("Devlivery-Proxy2");
        
        return (
          <div
            key={`slide-${index}`}
            className={`slider-image ${index === currentIndex ? "active" : ""} ${isDevliveryImage ? "devlivery-image" : ""}`}
            style={{
              backgroundImage: `url("${image.replace(/ /g, '%20')}")`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
              position: "absolute",
              top: isDevliveryImage ? "auto" : "0",
              bottom: isDevliveryImage ? "-10%" : "auto",
              left: 0,
              width: "100%",
              height: "100%",
              opacity: index === currentIndex ? 1 : 0,
              transition: "opacity 0.8s ease-in-out",
              zIndex: index === currentIndex ? 1 : 0,
            }}
            aria-hidden={index !== currentIndex}
          >
            {/* Overlay sombre pour améliorer la lisibilité du texte */}
            <div 
              className="slider-image-overlay"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                zIndex: 1,
              }}
            />
          </div>
        );
      })}
      
      {/* Boutons de navigation (dots) */}
      <div className="slider-dots" role="tablist" aria-label="Navigation du slider">
        {images.map((_, index) => (
          <button
            key={`dot-${index}`}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Aller à l'image ${index + 1}`}
            className={`slider-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};
