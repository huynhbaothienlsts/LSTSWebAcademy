import React from "react";
import ReactDOM from "react-dom/client";
import App from "../app/page";
import "../app/globals.css";
import "../app/lesson-system.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
