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
            e bebidas que a gente ama: bubble tea, mochi, taiyaki e tacos
            doces inspirados na cultura asiática.
          </p>
          <p>
            Aqui você encontra desde um bubble tea de brown sugar até mochis
            de matcha e taro, passando por taiyakis recheados e tacos
            crocantes de chocolate.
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