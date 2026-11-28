import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { TarefasProvider } from "./context/TarefasContext.jsx";
import "./styles/style.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TarefasProvider>
      <App />
    </TarefasProvider>
  </React.StrictMode>,
);
