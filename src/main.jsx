import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/botoes.css";
import "./styles/banner.css";
import "./styles/paginas.css";
import "./styles/produtos.css";
import "./styles/catalogo-circulos.css";
import "./styles/grade-doces.css";
import "./styles/sobre.css";
import "./styles/home.css";
import "./styles/contato.css";
import "./styles/carrinho.css";
import "./styles/footer.css";
import "./styles/responsivo.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);