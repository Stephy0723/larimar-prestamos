"use client"

import { useMemo, useState } from "react"
import "./reports.css"
import { useToast } from "@/components/ui/toast"

type Periodo = "hoy" | "semana" | "mes"
type TipoReporte = "general" | "cobranza" | "mora"
type Sucursal = "todas" | "principal" | "norte"

interface ReportRow {
  id: number
  fecha: string
  contrato: string
  cliente: string
  sucursal: Exclude<Sucursal, "todas">
  capital: number
  interes: number
  mora: number
  estado: "Al dia" | "Vencido" | "Refinanciado"
}

const reportData: ReportRow[] = [
  {
    id: 1,
    fecha: "2026-02-19",
    contrato: "CONT-2026-0014",
    cliente: "Maria Lopez",
    sucursal: "principal",
    capital: 42000,
    interes: 6700,
    mora: 0,
    estado: "Al dia",
  },
  {
    id: 2,
    fecha: "2026-02-18",
    contrato: "CONT-2026-0051",
    cliente: "Jose Rojas",
    sucursal: "norte",
    capital: 58000,
    interes: 9100,
    mora: 1400,
    estado: "Vencido",
  },
  {
    id: 3,
    fecha: "2026-02-17",
    contrato: "CONT-2026-0038",
    cliente: "Angela Pina",
    sucursal: "principal",
    capital: 32000,
    interes: 5100,
    mora: 0,
    estado: "Refinanciado",
  },
  {
    id: 4,
    fecha: "2026-02-12",
    contrato: "CONT-2026-0096",
    cliente: "Carla Medina",
    sucursal: "norte",
    capital: 25000,
    interes: 4200,
    mora: 900,
    estado: "Vencido",
  },
  {
    id: 5,
    fecha: "2026-02-09",
    contrato: "CONT-2026-0110",
    cliente: "Luis Marte",
    sucursal: "principal",
    capital: 47000,
    interes: 7300,
    mora: 0,
    estado: "Al dia",
  },
  {
    id: 6,
    fecha: "2026-02-02",
    contrato: "CONT-2026-0124",
    cliente: "Noelia Cruz",
    sucursal: "norte",
    capital: 22000,
    interes: 3700,
    mora: 600,
    estado: "Vencido",
  },
  {
    id: 7,
    fecha: "2026-01-26",
    contrato: "CONT-2026-0130",
    cliente: "Raul Paredes",
    sucursal: "principal",
    capital: 36000,
    interes: 5800,
    mora: 0,
    estado: "Refinanciado",
  },
  {
    id: 8,
    fecha: "2026-01-15",
    contrato: "CONT-2026-0140",
    cliente: "Julia Dominguez",
    sucursal: "norte",
    capital: 29000,
    interes: 4400,
    mora: 1100,
    estado: "Vencido",
  },
]

const trendData = {
  hoy: [80, 60, 95, 72, 88],
  semana: [62, 75, 70, 86, 92],
  mes: [55, 67, 73, 78, 91],
} as const

export default function ReportsPage() {
  const { showToast } = useToast()
  const [periodo, setPeriodo] = useState<Periodo>("hoy")
  const [tipo, setTipo] = useState<TipoReporte>("general")
  const [sucursal, setSucursal] = useState<Sucursal>("todas")
  const [incluyeMora, setIncluyeMora] = useState(true)
  const [mostrarSoloVencidos, setMostrarSoloVencidos] = useState(false)

  const periodoInicio = useMemo(() => {
    const today = new Date()
    const start = new Date(today)
    start.setHours(0, 0, 0, 0)

    if (periodo === "hoy") return start
    if (periodo === "semana") {
      start.setDate(start.getDate() - 6)
      return start
    }

    start.setDate(start.getDate() - 29)
    return start
  }, [periodo])

  const filteredRows = useMemo(() => {
    return reportData.filter((row) => {
      const rowDate = new Date(`${row.fecha}T00:00:00`)
      if (rowDate < periodoInicio) return false
      if (sucursal !== "todas" && row.sucursal !== sucursal) return false
      if (mostrarSoloVencidos && row.estado !== "Vencido") return false
      if (tipo === "mora" && row.mora <= 0) return false
      if (tipo === "cobranza" && row.estado === "Refinanciado") return false
      return true
    })
  }, [sucursal, mostrarSoloVencidos, tipo, periodoInicio])

  const metrics = useMemo(() => {
    const capital = filteredRows.reduce((acc, row) => acc + row.capital, 0)
    const interes = filteredRows.reduce((acc, row) => acc + row.interes, 0)
    const mora = filteredRows.reduce((acc, row) => acc + row.mora, 0)
    const ingreso = capital + interes + (incluyeMora ? mora : 0)
    const vencidos = filteredRows.filter((row) => row.estado === "Vencido").length
    const ticket = filteredRows.length ? Math.round(capital / filteredRows.length) : 0
    return { capital, interes, mora, ingreso, vencidos, ticket }
  }, [filteredRows, incluyeMora])

  const reportTitle = useMemo(() => {
    if (tipo === "cobranza") return "Reporte de cobranza"
    if (tipo === "mora") return "Reporte de mora"
    return "Reporte general"
  }, [tipo])

  const exportar = (formato: "PDF" | "CSV") => {
    const moraLabel = incluyeMora ? "incluyendo mora" : "sin mora"
    showToast(`Exportando ${reportTitle} ${formato} (${periodo}, ${moraLabel})`, "info")
  }

  return (
    <div className="reports-page">
      <header className="reports-header">
        <div>
          <h2>Reportes</h2>
          <p>Analitica financiera, cartera y cobranza con filtros operativos.</p>
        </div>
      </header>

      <section className="admin-panel">
        <div className="reports-top">
          <div className="filters-grid">
            <div>
              <div className="field-head">
                <label className="text-sm font-medium text-gray-700">Periodo</label>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <select className="input-style" value={periodo} onChange={(e) => setPeriodo(e.target.value as Periodo)}>
                <option value="hoy">Hoy</option>
                <option value="semana">Ultima semana</option>
                <option value="mes">Ultimo mes</option>
              </select>
            </div>

            <div>
              <div className="field-head">
                <label className="text-sm font-medium text-gray-700">Tipo de reporte</label>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <select className="input-style" value={tipo} onChange={(e) => setTipo(e.target.value as TipoReporte)}>
                <option value="general">General</option>
                <option value="cobranza">Cobranza</option>
                <option value="mora">Mora</option>
              </select>
            </div>

            <div>
              <div className="field-head">
                <label className="text-sm font-medium text-gray-700">Sucursal</label>
                <span className="field-badge optional">Opcional</span>
              </div>
              <select className="input-style" value={sucursal} onChange={(e) => setSucursal(e.target.value as Sucursal)}>
                <option value="todas">Todas</option>
                <option value="principal">Principal</option>
                <option value="norte">Norte</option>
              </select>
            </div>
          </div>

          <div className="reports-actions">
            <button className={`btn ${incluyeMora ? "btn-secondary" : "btn-ghost"}`} onClick={() => setIncluyeMora((prev) => !prev)}>
              {incluyeMora ? "Mora incluida" : "Mora excluida"}
            </button>
            <button className={`btn ${mostrarSoloVencidos ? "btn-secondary" : "btn-ghost"}`} onClick={() => setMostrarSoloVencidos((prev) => !prev)}>
              {mostrarSoloVencidos ? "Mostrando vencidos" : "Filtrar vencidos"}
            </button>
            <button className="btn btn-primary" onClick={() => exportar("PDF")}>Exportar PDF</button>
            <button className="btn btn-ghost" onClick={() => exportar("CSV")}>Exportar CSV</button>
          </div>
        </div>
        <p className="reports-applied">
          Aplicando: {reportTitle}, periodo {periodo}, sucursal {sucursal}
          {mostrarSoloVencidos ? ", solo vencidos" : ""}.
        </p>
      </section>

      <section className="reports-kpis">
        <article className="admin-panel kpi-card">
          <p>Capital cobrado</p>
          <h3>{formatCurrency(metrics.capital)}</h3>
        </article>
        <article className="admin-panel kpi-card">
          <p>Interes generado</p>
          <h3>{formatCurrency(metrics.interes)}</h3>
        </article>
        <article className="admin-panel kpi-card">
          <p>Mora</p>
          <h3>{formatCurrency(metrics.mora)}</h3>
        </article>
        <article className="admin-panel kpi-card">
          <p>Ingreso total</p>
          <h3>{formatCurrency(metrics.ingreso)}</h3>
        </article>
        <article className="admin-panel kpi-card">
          <p>Contratos vencidos</p>
          <h3>{metrics.vencidos}</h3>
        </article>
        <article className="admin-panel kpi-card">
          <p>Ticket promedio</p>
          <h3>{formatCurrency(metrics.ticket)}</h3>
        </article>
      </section>

      <section className="reports-layout">
        <article className="admin-panel">
          <div className="section-head">
            <h3>{reportTitle}</h3>
            <span>{filteredRows.length} registros</span>
          </div>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Contrato</th>
                  <th>Cliente</th>
                  <th>Sucursal</th>
                  <th>Capital</th>
                  <th>Interes</th>
                  <th>Mora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.fecha}</td>
                    <td>{row.contrato}</td>
                    <td>{row.cliente}</td>
                    <td>{row.sucursal}</td>
                    <td>{formatCurrency(row.capital)}</td>
                    <td>{formatCurrency(row.interes)}</td>
                    <td>{formatCurrency(row.mora)}</td>
                    <td>
                      <span className={`status-pill ${row.estado === "Al dia" ? "active" : row.estado === "Vencido" ? "pending" : "closed"}`}>
                        {row.estado}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredRows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="empty-row">No hay datos para los filtros seleccionados.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="reports-side">
          <article className="admin-panel">
            <h3>Tendencia de cobranza</h3>
            <div className="trend-bars">
              {trendData[periodo].map((value, index) => (
                <div key={`${periodo}-${index}`} className="bar-item">
                  <div className="bar-track">
                    <div className="bar-fill" style={{ height: `${value}%` }} />
                  </div>
                  <span>{value}%</span>
                </div>
              ))}
            </div>
          </article>

          <article className="admin-panel">
            <h3>Validacion de calidad</h3>
            <ul className="muted-list">
              <li>Contrato y fecha deben existir en cada movimiento.</li>
              <li>Monto de capital y de interes no pueden ser negativos.</li>
              <li>La mora se incluye solo si esta validada.</li>
              <li>Antes de exportar, revisa vencidos y refinanciados.</li>
            </ul>
            <button className="btn btn-secondary w-full mt-4" onClick={() => showToast("Cierre validado y listo para envio.", "success")}>
              Validar cierre
            </button>
          </article>
        </aside>
      </section>
    </div>
  )
}

function formatCurrency(value: number) {
  return `RD$ ${value.toLocaleString()}`
}
