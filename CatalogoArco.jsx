import { useState } from "react";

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
        {visiveis.map((p) => (
          <article className="doce-card" key={p.nome}>
            <img src={p.imagem} alt={p.nome} />
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <span className="doce-card-preco">R$ {p.preco.toFixed(2)}</span>
            <button className="doce-card-btn" onClick={() => onAdicionar(p)}>
              Adicionar ao carrinho
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CatalogoArco;