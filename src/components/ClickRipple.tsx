import React, { useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import "./clickRipple.css";

const ClickRipple: React.FC = () => {
  const { theme } = useTheme();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      for (let i = 0; i < 4; i++) {
        const bubble = document.createElement("span");
        bubble.className = "bubble";

        // Random size between 8px and 16px
        const size = 8 + Math.random() * 8;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;

        // Random offset for bubbly effect
        const offsetX = (Math.random() - 0.5) * 40;
        const offsetY = (Math.random() - 0.5) * 40;

        bubble.style.left = `${e.clientX + offsetX}px`;
        bubble.style.top = `${e.clientY + offsetY}px`;

        // Stagger animation delay
        bubble.style.animationDelay = `${i * 0.05}s`;

        // Add theme class for CSS styling
        if (theme === 'dark') {
          bubble.classList.add('bubble-dark');
        } else {
          bubble.classList.add('bubble-light');
        }

        document.body.appendChild(bubble);

        bubble.addEventListener("animationend", () => {
          bubble.remove();
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [theme]);

  return null;
};

export default ClickRipple; 