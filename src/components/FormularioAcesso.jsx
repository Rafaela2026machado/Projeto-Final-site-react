import { useState } from "react";

function FormularioAcesso() {
  const [gmail, setGmail] = useState("");
  const [tipo, setTipo] = useState("entrar");
  const [mensagemErro, setMensagemErro] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  function acessar(evento) {
    evento.preventDefault();
    setMensagemErro("");
    setMensagemSucesso("");

    if (!gmail.trim().toLowerCase().endsWith("@gmail.com")) {
      setMensagemErro("Digite um Gmail válido.");
      return;
    }

    setMensagemSucesso(
      tipo === "entrar"
        ? `Entrada demonstrativa com ${gmail}.`
        : `Cadastro demonstrativo com ${gmail}.`
    );
  }

  return (
    <section className="secao-cereja">
      <h2>Minha Conta</h2>
      <p>Entre ou cadastre-se com seu Gmail.</p>

      <div className="acesso-opcoes">
        <button type="button" onClick={() => setTipo("entrar")}>
          Entrar
        </button>
        <button type="button" onClick={() => setTipo("cadastrar")}>
          Cadastrar
        </button>
      </div>

      <form className="formulario" onSubmit={acessar} noValidate>
        <input
          type="email"
          placeholder="Digite seu Gmail"
          value={gmail}
          onChange={(evento) => setGmail(evento.target.value)}
        />
        <button type="submit">
          {tipo === "entrar" ? "Entrar" : "Cadastrar"}
        </button>
      </form>

      {mensagemErro && <p className="erro">{mensagemErro}</p>}
      {mensagemSucesso && <p className="sucesso">{mensagemSucesso}</p>}
    </section>
  );
}

export default FormularioAcesso;
