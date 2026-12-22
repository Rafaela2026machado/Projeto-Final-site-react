import ArteHero from "../components/ArteHero";
import IconeCategoria from "../components/IconeCategoria";
import CatalogoCirculos from "../components/CatalogoCirculos";
import {
  catalogoBubbleTea,
  catalogoMochi,
  catalogoTaiyaki,
  catalogoTacos,
} from "../data/produtos";

const ITENS_DESTAQUE = ["Bubble Tea", "Mochi", "Tacos", "Taiyaki"];

const DIFERENCIAIS = [
  {
    titulo: "4 categorias",
    texto: "Bubble Tea, Mochi, Tacos e Taiyaki.",
  },
  {
    titulo: "40 opções",
    texto: "Dez produtos em cada categoria.",
  },
  {
    titulo: "Escolha seu favorito",
    texto: "Confira fotos, nomes e preços no catálogo.",
  },
  {
    titulo: "Pedido fácil",
    texto: "Adicione seus produtos ao carrinho.",
  },
];

const CATEGORIAS = [
  { nome: "Bubble Tea", tipo: "bubbleTea" },
  { nome: "Mochi", tipo: "mochi" },
  { nome: "Tacos", tipo: "tacos" },
  { nome: "Taiyaki", tipo: "taiyaki" },
];

const ESTATISTICAS = [
  { numero: "4", texto: "categorias" },
  { numero: "40", texto: "produtos" },
  { numero: "10", texto: "opções por categoria" },
];

function Home({ onNavegar, onAdicionar }) {
  return (
    <>
      <section className="banner-cereja">
        <div className="banner-texto">
          <span className="selo">Doces e bebidas • Cereja Lunar</span>

          <h2>
            Felicidade <span>adoçada,</span> sem culpa.
          </h2>

          <p>
            Bubble Tea, Mochi, Tacos e Taiyaki para você escolher seus
            favoritos na Cereja Lunar.
          </p>

          <div className="banner-botoes">
            <button
              className="btn-catalogo"
              onClick={() => onNavegar("produtos")}
            >
              Ver sabores <span className="seta">→</span>
            </button>

            <button
              className="btn-pedido"
              onClick={() => onNavegar("carrinho")}
            >
              Pedir agora
            </button>
          </div>

          <ul className="banner-itens">
            {ITENS_DESTAQUE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <ArteHero />

        <svg
          className="onda-banner"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 40 C240 90 480 0 720 40 S1200 80 1440 30 V80 H0 Z" />
        </svg>
      </section>

      <section className="secao-diferenciais">
        <div className="diferenciais-grade">
          {DIFERENCIAIS.map((item) => (
            <div className="diferencial" key={item.titulo}>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sobre-loja">
        <span className="selo">Nossa história</span>

        <h2>Sobre a Cereja Lunar</h2>

        <p>
          A Cereja Lunar reúne quatro categorias em um só lugar: Bubble Tea,
          Mochi, Tacos e Taiyaki.
        </p>

        <p>
          Nosso catálogo apresenta diferentes opções para você conhecer,
          escolher seus favoritos e adicionar ao carrinho.
        </p>
      </section>

      <section className="secao-categorias">
        <h2>Compre por categoria</h2>

        <div className="categorias-grade">
          {CATEGORIAS.map((categoria) => (
            <button
              className="categoria-item"
              key={categoria.nome}
              onClick={() => onNavegar("produtos")}
            >
              <span className="categoria-icone">
                <IconeCategoria tipo={categoria.tipo} />
              </span>

              <span className="categoria-nome">{categoria.nome}</span>
            </button>
          ))}
        </div>
      </section>

      <CatalogoCirculos
        titulo="Bubble Tea"
        itens={catalogoBubbleTea}
        onAdicionar={onAdicionar}
      />

      <CatalogoCirculos
        titulo="Mochi"
        itens={catalogoMochi}
        onAdicionar={onAdicionar}
      />

      <CatalogoCirculos
        titulo="Taiyaki"
        itens={catalogoTaiyaki}
        onAdicionar={onAdicionar}
      />

      <CatalogoCirculos
        titulo="Tacos"
        itens={catalogoTacos}
        onAdicionar={onAdicionar}
      />

      <section className="secao-historia">
        <div className="historia-conteudo">
          <div className="historia-texto">
            <h2>Conheça nosso catálogo</h2>

            <p>
              São quatro categorias com dez opções cada. Explore os produtos
              e encontre seus favoritos na Cereja Lunar.
            </p>

            <button
              className="btn-conhecer"
              onClick={() => onNavegar("sobre")}
            >
              Conhecer a loja
            </button>
          </div>

          <div className="historia-stats">
            {ESTATISTICAS.map((stat) => (
              <div className="stat-card" key={stat.texto}>
                <strong>{stat.numero}</strong>
                <span>{stat.texto}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
