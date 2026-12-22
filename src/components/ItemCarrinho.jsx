function ItemCarrinho({ item, onAlterarQuantidade, onRemover }) {
  const subtotal = item.preco * item.quantidade;

  return (
    <li className="item-carrinho">
      <div className="item-info">
        <h3>{item.nome}</h3>
        <span>R$ {item.preco.toFixed(2)} cada</span>
      </div>

      <div className="item-quantidade">
        <button
          aria-label={`Diminuir quantidade de ${item.nome}`}
          onClick={() => onAlterarQuantidade(item.nome, -1)}
        >
          −
        </button>
        <strong>{item.quantidade}</strong>
        <button
          aria-label={`Aumentar quantidade de ${item.nome}`}
          onClick={() => onAlterarQuantidade(item.nome, 1)}
        >
          +
        </button>
      </div>

      <span className="item-subtotal">R$ {subtotal.toFixed(2)}</span>

      <button className="btn-remover" onClick={() => onRemover(item.nome)}>
        Remover
      </button>
    </li>
  );
}

export default ItemCarrinho;