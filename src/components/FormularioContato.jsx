import { useState } from "react";

const EMAIL_LOJA = "contato@cerejalunar.com.br";

const FORMULARIO_VAZIO = {
  nome: "",
  email: "",
  mensagem: "",
};

function FormularioContato() {
  const [formulario, setFormulario] = useState(FORMULARIO_VAZIO);
  const [mensagemErro, setMensagemErro] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  function existeCampoVazio() {
    return Object.values(formulario).some((valor) => !valor.trim());
  }

  function enviarMensagem(evento) {
    evento.preventDefault();
    setMensagemErro("");
    setMensagemSucesso("");

    if (existeCampoVazio()) {
      setMensagemErro("Preencha todos os campos antes de enviar.");
      return;
    }

    setFormulario(FORMULARIO_VAZIO);
    setMensagemSucesso(`Mensagem enviada com sucesso! Contato: ${EMAIL_LOJA}`);
  }

  return (
    <section className="secao-cereja">
      <h2>Fale com a Cereja Lunar</h2>
      <p>Dúvidas, sugestões ou pedidos? Envie sua mensagem.</p>

      <form className="formulario" onSubmit={enviarMensagem} noValidate>
        <input
          name="nome"
          placeholder="Seu nome"
          value={formulario.nome}
          onChange={atualizarCampo}
        />
        <input
          type="email"
          name="email"
          placeholder="Seu e-mail"
          value={formulario.email}
          onChange={atualizarCampo}
        />
        <textarea
          name="mensagem"
          placeholder="Sua mensagem"
          value={formulario.mensagem}
          onChange={atualizarCampo}
        />
        <button type="submit">Enviar</button>
      </form>

      {mensagemErro && <p className="erro">{mensagemErro}</p>}
      {mensagemSucesso && <p className="sucesso">{mensagemSucesso}</p>}
    </section>
  );
}

export default FormularioContato;
