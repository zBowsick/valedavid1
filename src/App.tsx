import { Routes, Route } from 'react-router-dom';
import './App.css';

import LoginPage from './pages/LoginPage/LoginPage';
import MainLayout from './layouts/mainLayout';
import PanelPrincipalPage from './pages/PanelPrincipalPage/PanelPrincipalPage';
import InventarioPage from './pages/InventarioPage/InventarioPage';
import SolicitudesPage from './pages/SolicitudesPage/SolucitudesPage';
import AyudaPage from './pages/AyudaPage/AyudaPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route path="/" element={<MainLayout />}>
        <Route index element={<PanelPrincipalPage />} />
        <Route path="inventario" element={<InventarioPage />} />
        <Route path="solicitudes" element={<SolicitudesPage />} />   
        <Route path="ayuda" element={<AyudaPage />} />
      </Route>
    </Routes>
  );
}