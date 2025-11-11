import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// PrimeReact стили
import "primereact/resources/themes/lara-light-indigo/theme.css"; // тема
import "primereact/resources/primereact.min.css"; // базовые стили
import "primeicons/primeicons.css"; // иконки

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
