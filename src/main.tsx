import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { warmUpServer } from "./lib";

// 서버가 잠들어 있으면 첫 요청이 오래 걸리므로, 앱을 열 때 미리 깨운다
warmUpServer();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
