import ItemCarrinho from "../components/ItemCarrinho";

function Carrinho({
  itens = [],
  onAlterarQuantidade,
  onRemover,
  onFinalizar,
  onNavegar,
}) {
  const total = itens.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  if (itens.length === 0) {
    return (
      <section className="pagina">
        <h2>Seu carrinho</h2>
        <p className="carrinho-vazio">Seu carrinho está vazio.</p>
        <button
          className="btn-catalogo"
          onClick={() => onNavegar("produtos")}
        >
          Ver produtos
        </button>
      </section>
    );
  }

  return (
    <section className="pagina">
      <h2>Seu carrinho</h2>

      <ul className="carrinho-lista">
        {itens.map((item) => (
          <ItemCarrinho
            key={item.nome}
            item={item}
            onAlterarQuantidade={onAlterarQuantidade}
            onRemover={onRemover}
          />
        ))}
      </ul>

      <div className="carrinho-total">
        <strong>Total: R$ {total.toFixed(2)}</strong>
        <button className="btn-catalogo" onClick={onFinalizar}>
          Finalizar pedido
        </button>
      </div>
    </section>
  );
}

export default Carrinho;