import { useRef, useState } from "react";

function CatalogoCirculos({ titulo, itens, onAdicionar }) {
  const trilho = useRef(null);
  const [selecionado, setSelecionado] = useState(0);

  function rolar(direcao) {
    trilho.current?.scrollBy({ left: direcao * 260, behavior: "smooth" });
  }

  return (
    <section className="catalogo-circulos">
      <div className="catalogo-circulos-topo">
        <h2>{titulo}</h2>
        <div className="catalogo-setas">
          <button onClick={() => rolar(-1)} aria-label="Anterior">‹</button>
          <button onClick={() => rolar(1)} aria-label="Próximo">›</button>
        </div>
      </div>

      <div className="catalogo-circulos-trilho" ref={trilho}>
        {itens.map((p, i) => (
          <button
            key={p.nome}
            className={i === selecionado ? "catalogo-circulo ativo" : "catalogo-circulo"}
            onClick={() => {
              setSelecionado(i);
              onAdicionar(p);
            }}
            aria-label={`Adicionar ${p.nome}`}
          >
            <img src={p.imagem} alt={p.nome} />
            <span className="catalogo-circulo-nome">{p.nome}</span>
            <span className="catalogo-circulo-preco">R$ {p.preco.toFixed(2)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CatalogoCirculos;