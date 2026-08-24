import { Outlet } from 'react-router-dom';
import SenaSpaceHeader from '../components/SENA-SpaceHeader/SenaSpaceHeader';
import "./mainLayoyt.css";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <SenaSpaceHeader
        tituloPortal="SENA SpaceHub"
        centroFormacion="Centro de Gestión de Mercados, Logística y Tecnologías de la Información"
      />

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}