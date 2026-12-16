import React from "react";
import { createRoot } from "react-dom/client";
// @ts-ignore - App.jsx is a JavaScript module without a declaration file.
import App from "./App";
import "./styles/main.scss";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
