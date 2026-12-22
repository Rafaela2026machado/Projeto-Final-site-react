import CardProduto from "./CardProduto";

function CatalogoGrade({ titulo, itens, onAdicionar }) {
  return (
    <section className="grade-doces">
      <h2>{titulo}</h2>
      <div className="grade-doces-lista">
        {itens.map((produto) => (
          <CardProduto
            key={produto.nome}
            produto={produto}
            onAdicionar={onAdicionar}
            classe="grade-doce-card"
          />
        ))}
      </div>
    </section>
  );
}

export default CatalogoGrade;
