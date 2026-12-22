function BotaoCarrinho({ quantidade, onClick }) {
  return (
    <button
      className="botao-carrinho"
      onClick={onClick}
      aria-label={`Abrir carrinho (${quantidade} ${quantidade === 1 ? "item" : "itens"})`}
    >
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>

      {quantidade > 0 && <span className="botao-carrinho-contador">{quantidade}</span>}
    </button>
  );
}

export default BotaoCarrinho;
