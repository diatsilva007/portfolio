import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./i18n"; // inicializa i18n

import "./css/accessibility.css"; // Estilos de acessibilidade
import "./css/style.css"; // aproveitando CSS legado

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
