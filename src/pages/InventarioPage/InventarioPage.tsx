import './InventarioPage.css';

export default function InventarioPage() {
  const equipos = [
    { id: 'EQ-001', nombre: 'Portátil HP ProBook 440 G8', ambiente: 'Ambiente 301', estado: 'Disponible', serial: '5CD1234XYZ' },
    { id: 'EQ-002', nombre: 'PC Escritorio Lenovo ThinkCentre', ambiente: 'Ambiente 301', estado: 'En uso', serial: 'MJ089ABC' },
    { id: 'EQ-003', nombre: 'Portátil Dell Latitude 3420', ambiente: 'Ambiente 302', estado: 'Disponible', serial: '789JKL45' },
    { id: 'EQ-004', nombre: 'All-in-One HP 200 G4', ambiente: 'Ambiente 302', estado: 'Mantenimiento', serial: '456MNO78' },
    { id: 'EQ-005', nombre: 'Portátil Lenovo ThinkPad E14', ambiente: 'Ambiente 303', estado: 'Disponible', serial: '990PQR11' }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>💻 Catálogo de Inventario de Equipos</h2>
          <p>Gestión y disponibilidad de hardware en laboratorios</p>
        </div>
        <button className="btn-primary">+ Registrar Equipo</button>
      </div>

      <div className="table-card">
        <table className="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre del Equipo</th>
              <th>Ubicación</th>
              <th>Número de Serie</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {equipos.map((eq) => (
              <tr key={eq.id}>
                <td><strong>{eq.id}</strong></td>
                <td>{eq.nombre}</td>
                <td>{eq.ambiente}</td>
                <td className="code-text">{eq.serial}</td>
                <td>
                  <span className={`status-pill ${eq.estado.toLowerCase().replace(' ', '-')}`}>
                    {eq.estado}
                  </span>
                </td>
                <td><button className="btn-action">Solicitar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}