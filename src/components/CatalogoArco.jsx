import { useState } from "react";
import CardProduto from "./CardProduto";

function CatalogoArco({ titulo, subtitulo, itens, onAdicionar }) {
  const [filtro, setFiltro] = useState("Todos");
  const categorias = ["Todos", ...new Set(itens.map((p) => p.categoria))];
  const visiveis = filtro === "Todos" ? itens : itens.filter((p) => p.categoria === filtro);

  return (
    <section className="catalogo-arco">
      <div className="catalogo-arco-topo">
        <div>
          <h2>{titulo}</h2>
          <p>{subtitulo}</p>
        </div>
        <div className="catalogo-filtros">
          {categorias.map((cat) => (
            <button
              key={cat}
              className={filtro === cat ? "catalogo-filtro ativo" : "catalogo-filtro"}
              onClick={() => setFiltro(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="catalogo-arco-grade">
        {visiveis.map((produto) => (
          <CardProduto
            key={produto.nome}
            produto={produto}
            onAdicionar={onAdicionar}
            mostrarDescricao
            textoBotao="Adicionar ao carrinho"
            classePreco="doce-card-preco"
            classeBotao="doce-card-btn"
          />
        ))}
      </div>
    </section>
  );
}

export default CatalogoArco;