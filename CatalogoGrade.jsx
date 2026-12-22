function CatalogoGrade({ titulo, itens, onAdicionar }) {
  return (
    <section className="grade-doces">
      <h2>{titulo}</h2>
      <div className="grade-doces-lista">
        {itens.map((p) => (
          <article className="grade-doce-card" key={p.nome}>
            <img src={p.imagem} alt={p.nome} />
            <h3>{p.nome}</h3>
            <span>R$ {p.preco.toFixed(2)}</span>
            <button onClick={() => onAdicionar(p)}>Adicionar</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CatalogoGrade;