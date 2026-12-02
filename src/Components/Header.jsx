import logo from '../Assets/images/jarvis-logo-classic.png';
import '../Assets/Styles/Header.css';

function Header() {
  return (
    <header className="header">

      {/* Espaço esquerdo */}
      <div className="header-left"></div>

      {/* Logo centralizada */}
      <img
        src={logo}
        alt="Logo Jarvis"
        className="header-logo"
      />

      {/* Botão de menu */}
      <button className="header-menu">
        ☰
      </button>

    </header>
  );
}

export default Header;