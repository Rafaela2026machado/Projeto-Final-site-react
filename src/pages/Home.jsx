import ArteHero from "../components/ArteHero";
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

function IconeCategoria({ tipo }) {
  if (tipo === "bubbleTea") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path
          d="M34 28 L66 28 L61 84 Q60 89 55 89 H45 Q40 89 39 84 Z"
          fill="#f6e7cf"
          stroke="#f48aaa"
          strokeWidth="3"
        />
        <rect x="30" y="23" width="40" height="8" rx="4" fill="#f48aaa" />
        <path
          d="M57 12 L51 65"
          stroke="#812c4c"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="45" cy="78" r="4" fill="#812c4c" />
        <circle cx="54" cy="82" r="4" fill="#812c4c" />
        <circle cx="59" cy="74" r="4" fill="#812c4c" />
      </svg>
    );
  }

  if (tipo === "mochi") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="75" rx="34" ry="9" fill="#f6c3d6" />
        <circle cx="35" cy="54" r="19" fill="#fff0f5" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="64" cy="54" r="19" fill="#f6c3d6" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="50" cy="35" r="18" fill="#fff0f5" stroke="#f48aaa" strokeWidth="2" />
        <circle cx="44" cy="31" r="3" fill="#ffffff" />
      </svg>
    );
  }

  if (tipo === "tacos") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path
          d="M18 62 Q22 30 50 28 Q78 30 82 62 L75 76 Q50 88 25 76 Z"
          fill="#e8b66f"
          stroke="#bd854b"
          strokeWidth="3"
        />
        <path
          d="M25 58 Q50 42 75 58"
          fill="none"
          stroke="#6fa356"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="38" cy="54" r="5" fill="#e94f83" />
        <circle cx="58" cy="50" r="5" fill="#f48aaa" />
        <circle cx="65" cy="61" r="4" fill="#812c4c" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M18 48 Q18 28 39 30 L70 34 Q83 38 79 55 L70 72 Q63 83 48 77 L25 65 Q16 60 18 48 Z"
        fill="#e8b66f"
        stroke="#bd854b"
        strokeWidth="3"
      />
      <path
        d="M27 43 Q48 35 72 45"
        fill="none"
        stroke="#f48aaa"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="38" cy="52" r="3" fill="#812c4c" />
      <circle cx="58" cy="57" r="3" fill="#812c4c" />
      <circle cx="68" cy="47" r="3" fill="#812c4c" />
      <circle cx="35" cy="64" r="3" fill="#812c4c" />
    </svg>
  );
}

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
