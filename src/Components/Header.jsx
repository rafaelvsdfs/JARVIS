import logo from '../Assets/images/jarvis-logo-classic.png';
import Hamburguer from '../Assets/images/Hamburguer-menu.png';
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
        <img
          src={Hamburguer}
          alt="Logo Jarvis"
          className="header-hamburguer"
        />
      </button>

    </header>
  );
}

export default Header;