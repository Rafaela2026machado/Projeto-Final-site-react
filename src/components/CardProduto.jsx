function CardProduto({
  produto,
  onAdicionar,
  classe = "doce-card",
  mostrarDescricao = false,
  textoBotao = "Adicionar",
  classePreco,
  classeBotao,
}) {
  return (
    <article className={classe}>
      <img src={produto.imagem} alt={produto.nome} />
      <h3>{produto.nome}</h3>
      {mostrarDescricao && <p>{produto.descricao}</p>}
      <span className={classePreco}>R$ {produto.preco.toFixed(2)}</span>
      <button className={classeBotao} onClick={() => onAdicionar(produto)}>
        {textoBotao}
      </button>
    </article>
  );
}

export default CardProduto;
