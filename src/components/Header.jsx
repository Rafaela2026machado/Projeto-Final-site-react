function Header({ onNavegar }) {
  return (
    <header className="header">
      <h1 className="marca">Cereja Lunar</h1>

      <nav className="menu">
        <button onClick={() => onNavegar("home")}>Início</button>
        <button onClick={() => onNavegar("sobre")}>Sobre</button>
        <button onClick={() => onNavegar("produtos")}>Produtos</button>
        <button onClick={() => onNavegar("contato")}>Contato</button>
      </nav>
    </header>
  );
}

export default Header;
