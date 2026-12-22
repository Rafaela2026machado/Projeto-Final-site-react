import CatalogoGrade from "../components/CatalogoGrade";
import FormularioAcesso from "../components/FormularioAcesso";
import FormularioContato from "../components/FormularioContato";
import { catalogoProdutos } from "../data/produtos";

function Contato({ onAdicionar }) {
  return (
    <>
      <FormularioAcesso />
      <FormularioContato />
      <CatalogoGrade
        titulo="Produtos"
        itens={catalogoProdutos}
        onAdicionar={onAdicionar}
      />
    </>
  );
}

export default Contato;
