import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { TanstackQueryProvider } from "./providers/tanstack-query.provider.tsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TanstackQueryProvider>
      <ToastContainer position="top-right" />
      <App />
    </TanstackQueryProvider>
  </StrictMode>,
);
