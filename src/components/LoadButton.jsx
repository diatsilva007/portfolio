import React from "react";
import { motion } from "framer-motion";
import "./LoadButton.css";

const LoadButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  isLoading = false,
  loadingText,
  ...props
}) => {
  return (
    <motion.button
      type={type}
      className={`load-button ${isLoading ? "loading" : ""}`}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={{ scale: isLoading ? 1 : 1.05 }}
      whileTap={{ scale: isLoading ? 1 : 0.95 }}
      {...props}
    >
      <span className="load-button-content">
        {isLoading ? (
          <>
            <span className="spinner" aria-hidden="true"></span>
            <span className="loading-text">{loadingText}</span>
          </>
        ) : (
          children
        )}
      </span>
    </motion.button>
  );
};

export default LoadButton;
