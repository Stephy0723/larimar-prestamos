"use client"

import { useMemo, useState } from "react"
import "./dashboard.css"

type Period = "dia" | "semana" | "mes" | "ano"

const periodData = {
  dia: {
    carteraActiva: 3820000,
    desembolsado: 185000,
    cobrado: 142000,
    mora: 179000,
    par30: 4.8,
    recuperacion: 91.2,
    ticket: 47250,
    morosos: 19,
    aprobacion: 73,
  },
  semana: {
    carteraActiva: 3920000,
    desembolsado: 820000,
    cobrado: 731000,
    mora: 188000,
    par30: 4.9,
    recuperacion: 89.7,
    ticket: 48800,
    morosos: 22,
    aprobacion: 71,
  },
  mes: {
    carteraActiva: 4085000,
    desembolsado: 3210000,
    cobrado: 2860000,
    mora: 201000,
    par30: 4.6,
    recuperacion: 88.3,
    ticket: 50300,
    morosos: 26,
    aprobacion: 69,
  },
  ano: {
    carteraActiva: 4260000,
    desembolsado: 38320000,
    cobrado: 35270000,
    mora: 242000,
    par30: 5.1,
    recuperacion: 86.9,
    ticket: 51600,
    morosos: 34,
    aprobacion: 67,
  },
} as const

const dueSoon = [
  { cliente: "Maria Lopez", contrato: "CONT-2026-0142", vence: "20 Feb 2026", cuota: 12500, riesgo: "Medio" },
  { cliente: "Jose Rojas", contrato: "CONT-2026-0098", vence: "21 Feb 2026", cuota: 8200, riesgo: "Alto" },
  { cliente: "Angela Pina", contrato: "CONT-2026-0159", vence: "22 Feb 2026", cuota: 10600, riesgo: "Bajo" },
  { cliente: "Luis Marte", contrato: "CONT-2026-0067", vence: "22 Feb 2026", cuota: 9500, riesgo: "Medio" },
]

const teamBoard = [
  { agente: "Carla M", recuperado: 386000, efectividad: 94 },
  { agente: "Edgar V", recuperado: 342000, efectividad: 90 },
  { agente: "Noelia S", recuperado: 319000, efectividad: 89 },
]

const quickActions = [
  { label: "Crear prestamo", detail: "Nuevo contrato y evaluacion inicial" },
  { label: "Registrar pago", detail: "Aplicar cuota y actualizar saldo" },
  { label: "Subir documento", detail: "Completar expediente del cliente" },
  { label: "Ver reportes", detail: "Revision de riesgo y productividad" },
]

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>("mes")
  const [target, setTarget] = useState(3000000)
  const [alertsOnlyHighRisk, setAlertsOnlyHighRisk] = useState(false)

  const metrics = useMemo(() => periodData[period], [period])
  const avanceCobro = Math.min(100, Math.round((metrics.cobrado / target) * 100))
  const saldoPendiente = Math.max(0, target - metrics.cobrado)

  const upcomingFiltered = useMemo(() => {
    if (!alertsOnlyHighRisk) return dueSoon
    return dueSoon.filter((item) => item.riesgo === "Alto")
  }, [alertsOnlyHighRisk])

  return (
    <div className="dashboard-container">
      <section className="hero-strip">
        <div>
          <h2>Dashboard Ejecutivo</h2>
          <p>Seguimiento de cartera, riesgo y cobranza para decisiones diarias.</p>
          <div className="hero-meta">
            <span className="meta-chip">Actualizado: 19 Feb 2026, 9:42 AM</span>
            <span className="meta-chip success">Caja conciliada 98%</span>
            <span className="meta-chip warning">3 casos en seguimiento</span>
          </div>
        </div>
        <div className="dashboard-filters">
          <button className={`filter-btn ${period === "dia" ? "active" : ""}`} onClick={() => setPeriod("dia")}>Dia</button>
          <button className={`filter-btn ${period === "semana" ? "active" : ""}`} onClick={() => setPeriod("semana")}>Semana</button>
          <button className={`filter-btn ${period === "mes" ? "active" : ""}`} onClick={() => setPeriod("mes")}>Mes</button>
          <button className={`filter-btn ${period === "ano" ? "active" : ""}`} onClick={() => setPeriod("ano")}>Ano</button>
        </div>
      </section>

      <section className="metrics-grid">
        <article className="metric-card highlight">
          <p>Cartera activa</p>
          <h3>RD$ {metrics.carteraActiva.toLocaleString()}</h3>
          <span className="positive">Saldo vivo en contratos vigentes</span>
          <small className="metric-trend">+2.4% vs periodo previo</small>
        </article>
        <article className="metric-card">
          <p>Desembolsado</p>
          <h3>RD$ {metrics.desembolsado.toLocaleString()}</h3>
          <span className="positive">Prestamos emitidos en el periodo</span>
          <small className="metric-trend">Ticket promedio RD$ {metrics.ticket.toLocaleString()}</small>
        </article>
        <article className="metric-card">
          <p>Cobrado</p>
          <h3 className="primary">RD$ {metrics.cobrado.toLocaleString()}</h3>
          <span className="positive">Entrada de caja efectiva</span>
          <small className="metric-trend">Meta restante RD$ {saldoPendiente.toLocaleString()}</small>
        </article>
        <article className="metric-card">
          <p>Cartera en mora</p>
          <h3 className="danger">RD$ {metrics.mora.toLocaleString()}</h3>
          <span className="negative">Requiere gestion preventiva</span>
          <small className="metric-trend danger-text">Morosos activos: {metrics.morosos}</small>
        </article>
      </section>

      <section className="kpi-grid">
        <article className="panel-card">
          <h4>Riesgo y rentabilidad</h4>
          <div className="kpi-row">
            <div><span>PAR 30</span><strong>{metrics.par30}%</strong></div>
            <div><span>Recuperacion</span><strong>{metrics.recuperacion}%</strong></div>
            <div><span>Ticket promedio</span><strong>RD$ {metrics.ticket.toLocaleString()}</strong></div>
            <div><span>Tasa de aprobacion</span><strong>{metrics.aprobacion}%</strong></div>
          </div>
        </article>

        <article className="panel-card">
          <h4>Meta de cobro del periodo</h4>
          <div className="goal-head">
            <p>Meta definida por gerencia</p>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value) || 0)}
            />
          </div>
          <div className="goal-bar">
            <div style={{ width: `${avanceCobro}%` }} />
          </div>
          <p className="goal-foot">
            Avance: <strong>{avanceCobro}%</strong> | Morosos activos: <strong>{metrics.morosos}</strong>
          </p>
        </article>
      </section>

      <section className="dashboard-main">
        <article className="panel-card">
          <div className="panel-title-row">
            <h4>Vencimientos proximos (72h)</h4>
            <button
              className={`risk-filter ${alertsOnlyHighRisk ? "active" : ""}`}
              onClick={() => setAlertsOnlyHighRisk((prev) => !prev)}
            >
              {alertsOnlyHighRisk ? "Mostrando solo alto riesgo" : "Filtrar alto riesgo"}
            </button>
          </div>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Contrato</th>
                <th>Vence</th>
                <th>Cuota</th>
                <th>Riesgo</th>
              </tr>
            </thead>
            <tbody>
              {upcomingFiltered.map((item) => (
                <tr key={item.contrato}>
                  <td>{item.cliente}</td>
                  <td>{item.contrato}</td>
                  <td>{item.vence}</td>
                  <td>RD$ {item.cuota.toLocaleString()}</td>
                  <td>
                    <span className={`risk-pill ${item.riesgo.toLowerCase()}`}>{item.riesgo}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="dashboard-cards">
            {upcomingFiltered.map((item) => (
              <article key={`card-${item.contrato}`} className="due-card">
                <div className="due-card-head">
                  <strong>{item.cliente}</strong>
                  <span className={`risk-pill ${item.riesgo.toLowerCase()}`}>{item.riesgo}</span>
                </div>
                <p>{item.contrato}</p>
                <div className="due-card-meta">
                  <span>Vence: {item.vence}</span>
                  <span>Cuota: RD$ {item.cuota.toLocaleString()}</span>
                </div>
              </article>
            ))}
          </div>
        </article>

        <aside className="side-panel">
          <article className="panel-card">
            <h4>Equipo de cobranza</h4>
            <ul className="team-list">
              {teamBoard.map((item) => (
                <li key={item.agente}>
                  <div>
                    <strong>{item.agente}</strong>
                    <span>Recuperado: RD$ {item.recuperado.toLocaleString()}</span>
                  </div>
                  <em>{item.efectividad}%</em>
                </li>
              ))}
            </ul>
          </article>

          <article className="panel-card">
            <h4>Alertas de control</h4>
            <ul className="alert-list">
              <li>2 contratos superan 15 dias de atraso.</li>
              <li>1 expediente con documento de identidad pendiente.</li>
              <li>PAR30 dentro de umbral, pero en tendencia al alza.</li>
              <li>Caja del dia conciliada al 98%.</li>
            </ul>
          </article>

          <article className="panel-card">
            <h4>Acciones rapidas</h4>
            <ul className="quick-list">
              {quickActions.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </article>
        </aside>
      </section>
    </div>
  )
}
