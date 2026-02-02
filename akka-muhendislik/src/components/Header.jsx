import { NavLink } from "react-router-dom";
import logo from "../assets/akkalogo2.png";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <NavLink to="/">
            <img src={logo} alt="AK-KA Mühendislik Logo" />
          </NavLink>
        </div>

        <nav className="nav">
          <NavLink to="/" end>Ana Sayfa</NavLink>
          <NavLink to="/hakkimizda">Hakkımızda</NavLink>
          <NavLink to="/hizmetlerimiz">Hizmetlerimiz</NavLink>
          <NavLink to="/projeler">Projeler</NavLink>
          <NavLink to="/iletisim" className="cta">İletişim</NavLink>
        </nav>
      </div>
    </header>
  );
}
