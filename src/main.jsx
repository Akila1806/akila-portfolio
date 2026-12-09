import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AkilaPortfolio from "./AkilaPortfolio.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AkilaPortfolio />
  </StrictMode>
);