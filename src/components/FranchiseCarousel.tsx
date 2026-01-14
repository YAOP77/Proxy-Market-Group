import React, { useState, useEffect } from "react";

interface FranchiseCarouselProps {
  images: string[];
  interval?: number;
}

export const FranchiseCarousel: React.FC<FranchiseCarouselProps> = ({ 
  images, 
  interval = 3000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  if (images.length === 0) return null;

  return (
    <div className="franchise-carousel-container">
      <div className="franchise-carousel-wrapper">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Franchise ${index + 1}`}
            className={`franchise-carousel-image ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};
