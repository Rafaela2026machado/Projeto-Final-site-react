import CatalogoArco from "../components/CatalogoArco";
import { catalogoProdutos } from "../data/produtos";

function Produtos({ onAdicionar }) {
  return (
    <CatalogoArco
      titulo="Produtos"
      subtitulo="Bubble Tea, Mochi, Taiyaki e Taco — escolha seu favorito ♡"
      itens={catalogoProdutos}
      onAdicionar={onAdicionar}
    />
  );
}

export default Produtos;
