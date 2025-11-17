import React, { useState } from "react";
import { motion } from "framer-motion";
import "./LoadButton.css";

const LoadButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = (e) => {
    if (type === "submit") {
      // Apenas ativa o estado de loading, sem interferir no submit
      setIsLoading(true);
      // Reset loading state after form submission
      setTimeout(() => setIsLoading(false), 3000);
    }

    // Chama o onClick customizado se existir
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <motion.button
      type={type}
      className={`load-button ${isLoading ? "loading" : ""}`}
      onClick={handleClick}
      disabled={disabled}
      whileHover={{ scale: isLoading ? 1 : 1.05 }}
      whileTap={{ scale: isLoading ? 1 : 0.95 }}
      {...props}
    >
      <span className="load-button-content">
        {isLoading ? (
          <>
            <span className="spinner"></span>
            <span className="loading-text">Enviando...</span>
          </>
        ) : (
          children
        )}
      </span>
    </motion.button>
  );
};

export default LoadButton;
