import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BotaoCarrinho from "./components/BotaoCarrinho";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Produtos from "./pages/Produtos";
import Carrinho from "./pages/Carrinho";
import Contato from "./pages/Contato";

function App() {
  const [paginaAtual, setPaginaAtual] = useState("home");
  const [itensCarrinho, setItensCarrinho] = useState([]);

  const quantidadeTotal = itensCarrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  function adicionarAoCarrinho(produto) {
    setItensCarrinho((atuais) => {
      const jaExiste = atuais.some((item) => item.nome === produto.nome);

      if (jaExiste) {
        return atuais.map((item) =>
          item.nome === produto.nome
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [
        ...atuais,
        { nome: produto.nome, preco: produto.preco, quantidade: 1 },
      ];
    });
  }

  function alterarQuantidade(nome, variacao) {
    setItensCarrinho((atuais) =>
      atuais
        .map((item) =>
          item.nome === nome
            ? { ...item, quantidade: item.quantidade + variacao }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function removerDoCarrinho(nome) {
    setItensCarrinho((atuais) =>
      atuais.filter((item) => item.nome !== nome)
    );
  }

  function limparCarrinho() {
    setItensCarrinho([]);
  }

  function renderizarPagina() {
    if (paginaAtual === "sobre") {
      return <Sobre onAdicionar={adicionarAoCarrinho} />;
    }
    if (paginaAtual === "produtos") {
      return <Produtos onAdicionar={adicionarAoCarrinho} />;
    }
    if (paginaAtual === "contato") {
      return <Contato onAdicionar={adicionarAoCarrinho} />;
    }
    if (paginaAtual === "carrinho") {
      return (
        <Carrinho
          itens={itensCarrinho}
          onAlterarQuantidade={alterarQuantidade}
          onRemover={removerDoCarrinho}
          onFinalizar={limparCarrinho}
          onNavegar={setPaginaAtual}
        />
      );
    }
    return <Home onNavegar={setPaginaAtual} onAdicionar={adicionarAoCarrinho} />;
  }

  return (
    <div>
      <Header onNavegar={setPaginaAtual} />
      <main>{renderizarPagina()}</main>
      <Footer />
      <BotaoCarrinho
        quantidade={quantidadeTotal}
        onClick={() => setPaginaAtual("carrinho")}
      />
    </div>
  );
}

export default App;