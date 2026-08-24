import './PanelPrincipalPage.css';

export default function PanelPrincipalPage() {
  return (
    <div className="dashboard-container">
      {/* Encabezado */}
      <div className="dashboard-header">
        <div>
          <h2>Panel Principal de Ambientes y Tecnología</h2>
          <p>Indicadores en tiempo real de laboratorios de cómputo</p>
        </div>
        <div className="status-badge">
          <span className="dot green"></span> Estado del Sistema: Óptimo
        </div>
      </div>

      {/* Tarjetas de Métricas (KPIs) */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-title">TOTAL EQUIPOS CÓMPUTO</span>
          <div className="kpi-value">5</div>
          <span className="kpi-subtext green">• 10 Operativos / 2 Mantenimiento</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">PRÉSTAMOS ACTIVOS</span>
          <div className="kpi-value">3</div>
          <span className="kpi-subtext green">En uso por aprendices ADSO</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">OCUPACIÓN AMBIENTES</span>
          <div className="kpi-value blue-text">85%</div>
          <span className="kpi-subtext blue-text">Laboratorios 301 y 302 activos</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">INCIDENCIAS DE HARDWARE</span>
          <div className="kpi-value orange-text">2</div>
          <span className="kpi-subtext orange-text">1 Prioridad Alta / 1 Media</span>
        </div>
      </div>

      {/* Sección Inferior - Gráficos */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>📊 TASA DE OCUPACIÓN POR LABORATORIO</h3>
            <span className="tag">EN TIEMPO REAL</span>
          </div>

          <div className="progress-group">
            <div className="progress-label">
              <span>Ambiente 301 - Desarrollo Web (ADSO)</span>
              <span>90%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar green-bg" style={{ width: '90%' }}></div>
            </div>
          </div>

          <div className="progress-group">
            <div className="progress-label">
              <span>Ambiente 302 - Redes y Bases de Datos</span>
              <span>75%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar blue-bg" style={{ width: '75%' }}></div>
            </div>
          </div>

          <div className="progress-group">
            <div className="progress-label">
              <span>Ambiente 303 - Mantenimiento Hardware</span>
              <span>40%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar orange-bg" style={{ width: '40%' }}></div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>📊 DISTRIBUCIÓN DE ESTADO E HISTORIAL</h3>
            <span className="tag">SEMANA ACTUAL</span>
          </div>

          <div className="distribution-content">
            <div className="donut-chart">
              <div className="donut-hole">
                <span className="donut-value">12</span>
                <span className="donut-label">EQUIPOS</span>
              </div>
            </div>

            <div className="chart-legend">
              <span className="green">• Operativos (10)</span>
              <span className="orange">• Mantenimiento (2)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}