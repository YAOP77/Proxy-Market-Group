import React from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface ScrollAnimationProps {
  children: React.ReactNode;
  animationType?: "fadeIn" | "fadeInUp" | "fadeInLeft" | "fadeInRight" | "slideUp" | "scaleIn";
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

/**
 * Composant wrapper pour ajouter des animations au scroll
 * Utilise l'Intersection Observer API pour la performance
 */
export const ScrollAnimation: React.FC<ScrollAnimationProps> = ({
  children,
  animationType = "fadeInUp",
  delay = 0,
  duration = 0.6,
  className = "",
  threshold = 0.1,
  triggerOnce = true,
}) => {
  const [ref, isVisible] = useScrollAnimation({ threshold, triggerOnce });

  const animationClass = isVisible
    ? `scroll-animate scroll-animate-${animationType}`
    : "scroll-animate-hidden";

  const style: React.CSSProperties = {
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
  };

  return (
    <div
      ref={ref}
      className={`${animationClass} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};
