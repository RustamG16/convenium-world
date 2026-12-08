import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/inter";
import "./tokens.css";
import "./styles.css";
import App from "./App";
import { content } from "./content";

document.title = content.meta.title;
document.querySelector('meta[name="description"]')?.setAttribute("content", content.meta.description);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
