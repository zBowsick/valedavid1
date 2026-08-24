import { NavLink } from 'react-router-dom';
import './SenaSpaceHeader.css';

interface HeaderProps {
  tituloPortal?: string;
  centroFormacion?: string;
}

export default function SenaSpaceHeader({
  tituloPortal = "SENA SpaceHub",
  centroFormacion = "Centro de Gestión de Mercados, Logística y Tecnologías de la Información"
}: HeaderProps) {
  return (
    <header className="header-container">
      {/* Fila Superior */}
      <div className="header-top">
        <div className="brand-badge">{tituloPortal}</div>
        <div className="center-info">{centroFormacion}</div>

        <nav className="header-nav">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
            <span className="icon">📊</span>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/inventario" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
            <span className="icon">💻</span>
            <span>Inventario (5)</span>
          </NavLink>
          <NavLink to="/solicitudes" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
            <span className="icon">📋</span>
            <span>Préstamos (3)</span>
          </NavLink>
          <NavLink to="/ayuda" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
            <span className="icon">🛠️</span>
            <span>Ticketera (2)</span>
          </NavLink>
        </nav>
      </div>

      {/* Fila Usuario */}
      <div className="user-row">
        <div className="user-pill">
          <span className="green-dot"></span>
          <span className="user-name">Ana María Fajardo</span>
          <span className="role-tag">Aprendiz</span>
          <button className="logout-btn">Salir</button>
        </div>
      </div>

      {/* Fila Banner Inferior */}
      <div className="mode-banner">
        <div>
          👨‍🎓 Modo <strong>Aprendiz ADSO</strong> activo (Ficha: 2879451). Las solicitudes de préstamo autocompletan tus datos personales.
        </div>
        <button className="switch-btn">
          ⚡ <u>Cambiar a Operador/Admin</u>
        </button>
      </div>
    </header>
  );
}