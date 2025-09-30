import { useEffect } from "react";
import { gsap } from "gsap";

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Add smooth scroll behavior to all anchor links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;

      e.preventDefault();
      const targetId = target.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        gsap.to(window, {
          duration: 1.5,
          scrollTo: {
            y: targetElement,
            offsetY: 80,
          },
          ease: "power2.inOut",
        });
      }
    };

    // Add smooth scroll behavior to navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach((link) => {
      link.addEventListener("click", handleAnchorClick);
    });

    // Cleanup
    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("click", handleAnchorClick);
      });
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
