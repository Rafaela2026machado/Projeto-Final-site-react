import CatalogoArco from "../components/CatalogoArco";
import { catalogoSobre } from "../data/produtos";

function Sobre({ onAdicionar }) {
  return (
    <>
      <section className="sobre-loja">
        <div className="sobre-texto">
          <h2>Sobre a Cereja Lunar</h2>
          <p>
            A Cereja Lunar nasceu da vontade de reunir em um só lugar os doces
            que a gente ama: sobremesas brasileiras, doces coreanos, bolos
            caseiros e guloseimas asiáticas.
          </p>
          <p>
            Aqui você encontra desde um brigadeiro tradicional até um bolo de
            mel coreano (yakgwa), passando por macarons, mochi e brownies.
          </p>
        </div>
      </section>

      <CatalogoArco
        titulo="Nossos produtos"
        subtitulo="Um pouco de cada categoria ♡"
        itens={catalogoSobre}
        onAdicionar={onAdicionar}
      />
    </>
  );
}

export default Sobre;