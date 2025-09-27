import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { JobsProvider } from "./context/JobsContext";
import "./styles.css"; // create this file (see below)

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <JobsProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </JobsProvider>
  </React.StrictMode>
);
