"use client"

import { useMemo, useState } from "react"
import "./payments.css"
import { useToast } from "@/components/ui/toast"

type Tab = "resumen" | "historial" | "vencen"
type MovementType = "Pago" | "Mora"

interface DebtorProfile {
  name: string
  idNumber: string
  contractId: string
  dueDate: string
  currentBalance: number
}

interface PaymentForm {
  amount: string
  method: "Efectivo" | "Transferencia" | "Deposito"
  reference: string
}

interface FeeForm {
  amount: string
  reason: string
}

interface LedgerEntry {
  id: number
  type: MovementType
  contractId: string
  clientName: string
  amount: number
  method?: string
  reference?: string
  reason?: string
  balanceAfter: number
  createdAt: string
}

const upcomingDue = [
  { clientName: "Maria Lopez", contractId: "CONT-2026-0142", dueDate: "2026-02-20", installment: 12500, risk: "Medio" },
  { clientName: "Jose Rojas", contractId: "CONT-2026-0098", dueDate: "2026-02-21", installment: 8200, risk: "Alto" },
  { clientName: "Angela Pina", contractId: "CONT-2026-0159", dueDate: "2026-02-22", installment: 10600, risk: "Bajo" },
]

export default function PaymentsPage() {
  const { showToast } = useToast()
  const [tab, setTab] = useState<Tab>("resumen")
  const [searchName, setSearchName] = useState("")
  const [debtor, setDebtor] = useState<DebtorProfile | null>(null)
  const [paymentForm, setPaymentForm] = useState<PaymentForm>({
    amount: "",
    method: "Efectivo",
    reference: "",
  })
  const [feeForm, setFeeForm] = useState<FeeForm>({
    amount: "",
    reason: "",
  })
  const [ledger, setLedger] = useState<LedgerEntry[]>([])

  const metrics = useMemo(() => {
    const totalPayments = ledger
      .filter((entry) => entry.type === "Pago")
      .reduce((acc, entry) => acc + entry.amount, 0)
    const totalFees = ledger
      .filter((entry) => entry.type === "Mora")
      .reduce((acc, entry) => acc + entry.amount, 0)
    return {
      totalPayments,
      totalFees,
      netCollection: totalPayments - totalFees,
      movementsCount: ledger.length,
    }
  }, [ledger])

  const loadDebtor = () => {
    if (!searchName.trim()) {
      showToast("Ingresa un nombre de cliente para cargar el expediente.", "error")
      return
    }

    setDebtor({
      name: searchName.trim(),
      idNumber: "001-1234567-8",
      contractId: "CONT-2026-001",
      dueDate: "2026-12-15",
      currentBalance: 45000,
    })
    showToast("Expediente cargado correctamente.", "success")
  }

  const registerPayment = () => {
    if (!debtor) {
      showToast("Primero debes cargar un deudor.", "error")
      return
    }

    const amount = Number(paymentForm.amount)
    const missing: string[] = []
    if (!debtor.contractId) missing.push("No. contrato")
    if (!amount || amount <= 0) missing.push("Monto")
    if (!paymentForm.method) missing.push("Metodo")

    if (missing.length > 0) {
      showToast(`Faltan datos obligatorios: ${missing.join(", ")}`, "error")
      return
    }

    const nextBalance = Math.max(0, debtor.currentBalance - amount)
    const entry: LedgerEntry = {
      id: Date.now(),
      type: "Pago",
      contractId: debtor.contractId,
      clientName: debtor.name,
      amount,
      method: paymentForm.method,
      reference: paymentForm.reference.trim() || undefined,
      balanceAfter: nextBalance,
      createdAt: new Date().toISOString(),
    }

    setDebtor((prev) => (prev ? { ...prev, currentBalance: nextBalance } : prev))
    setLedger((prev) => [entry, ...prev])
    setPaymentForm((prev) => ({ ...prev, amount: "", reference: "" }))
    showToast("Pago registrado correctamente.", "success")
  }

  const applyLateFee = () => {
    if (!debtor) {
      showToast("Primero debes cargar un deudor.", "error")
      return
    }

    const amount = Number(feeForm.amount)
    if (!amount || amount <= 0) {
      showToast("Debes indicar un monto de mora valido.", "error")
      return
    }

    const nextBalance = debtor.currentBalance + amount
    const entry: LedgerEntry = {
      id: Date.now(),
      type: "Mora",
      contractId: debtor.contractId,
      clientName: debtor.name,
      amount,
      reason: feeForm.reason.trim() || undefined,
      balanceAfter: nextBalance,
      createdAt: new Date().toISOString(),
    }

    setDebtor((prev) => (prev ? { ...prev, currentBalance: nextBalance } : prev))
    setLedger((prev) => [entry, ...prev])
    setFeeForm({ amount: "", reason: "" })
    showToast("Mora aplicada correctamente.", "info")
  }

  return (
    <div className="payments-page">
      <header className="payments-header">
        <div>
          <h2>Gestion de Pagos</h2>
          <p>Estructura de datos clara para control financiero, auditoria y cobranza.</p>
        </div>
      </header>

      <section className="admin-panel">
        <div className="payments-tabs">
          {[
            { key: "resumen", label: "Resumen General" },
            { key: "historial", label: "Historial de Movimientos" },
            { key: "vencen", label: "Vencen Pronto" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key as Tab)}
              className={`payments-tab ${tab === item.key ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "resumen" && (
          <div className="payments-metrics">
            <MetricCard title="Cartera Activa" value="RD$ 1,250,000" />
            <MetricCard title="Pagos Registrados" value={formatCurrency(metrics.totalPayments)} accent />
            <MetricCard title="Mora Aplicada" value={formatCurrency(metrics.totalFees)} danger />
            <MetricCard title="Neto Recaudado" value={formatCurrency(metrics.netCollection)} />
          </div>
        )}

        {tab === "historial" && (
          <div className="table-wrap hidden md:block">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Tipo</th>
                  <th>Cliente</th>
                  <th>Contrato</th>
                  <th>Monto</th>
                  <th>Detalle</th>
                  <th>Saldo</th>
                </tr>
              </thead>
              <tbody>
                {ledger.length === 0 && (
                  <tr>
                    <td colSpan={7} className="empty-row">No hay movimientos registrados en esta sesion.</td>
                  </tr>
                )}
                {ledger.map((entry) => (
                  <tr key={entry.id}>
                    <td>{new Date(entry.createdAt).toLocaleString("es-DO")}</td>
                    <td>
                      <span className={`status-pill ${entry.type === "Pago" ? "active" : "pending"}`}>{entry.type}</span>
                    </td>
                    <td>{entry.clientName}</td>
                    <td>{entry.contractId}</td>
                    <td>{formatCurrency(entry.amount)}</td>
                    <td>{entry.type === "Pago" ? `${entry.method}${entry.reference ? ` | Ref: ${entry.reference}` : ""}` : entry.reason || "Mora aplicada"}</td>
                    <td>{formatCurrency(entry.balanceAfter)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {tab === "historial" && (
          <div className="space-y-3 md:hidden mt-3">
            {ledger.length === 0 && <div className="admin-panel"><p className="text-sm">No hay movimientos registrados en esta sesion.</p></div>}
            {ledger.map((entry) => (
              <div key={entry.id} className="admin-panel space-y-2">
                <p className="text-sm font-semibold text-[#0F2A3D]">{entry.clientName}</p>
                <p className="text-sm"><strong>Fecha:</strong> {new Date(entry.createdAt).toLocaleString("es-DO")}</p>
                <p className="text-sm"><strong>Contrato:</strong> {entry.contractId}</p>
                <p className="text-sm"><strong>Monto:</strong> {formatCurrency(entry.amount)}</p>
                <p className="text-sm"><strong>Saldo:</strong> {formatCurrency(entry.balanceAfter)}</p>
                <span className={`status-pill ${entry.type === "Pago" ? "active" : "pending"}`}>{entry.type}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "vencen" && (
          <div className="table-wrap hidden md:block">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Contrato</th>
                  <th>Fecha vencimiento</th>
                  <th>Cuota</th>
                  <th>Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {upcomingDue.map((item) => (
                  <tr key={item.contractId}>
                    <td>{item.clientName}</td>
                    <td>{item.contractId}</td>
                    <td>{item.dueDate}</td>
                    <td>{formatCurrency(item.installment)}</td>
                    <td>
                      <span className={`status-pill ${item.risk === "Alto" ? "pending" : item.risk === "Medio" ? "closed" : "active"}`}>
                        {item.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {tab === "vencen" && (
          <div className="space-y-3 md:hidden mt-3">
            {upcomingDue.map((item) => (
              <div key={item.contractId} className="admin-panel space-y-2">
                <p className="text-sm font-semibold text-[#0F2A3D]">{item.clientName}</p>
                <p className="text-sm"><strong>Contrato:</strong> {item.contractId}</p>
                <p className="text-sm"><strong>Vence:</strong> {item.dueDate}</p>
                <p className="text-sm"><strong>Cuota:</strong> {formatCurrency(item.installment)}</p>
                <span className={`status-pill ${item.risk === "Alto" ? "pending" : item.risk === "Medio" ? "closed" : "active"}`}>
                  {item.risk}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="admin-panel">
        <div className="search-grid">
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Buscar deudor</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input
              placeholder="Nombre del cliente"
              className="input-style"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
          </div>
          <div className="search-action">
            <button onClick={loadDebtor} className="btn btn-primary">Cargar expediente</button>
          </div>
        </div>
      </section>

      {debtor && (
        <section className="payments-layout">
          <article className="admin-panel debtor-card">
            <h3>Datos del deudor</h3>
            <ul>
              <li><span>Nombre</span><strong>{debtor.name}</strong></li>
              <li><span>Cedula</span><strong>{debtor.idNumber}</strong></li>
              <li><span>Contrato</span><strong>{debtor.contractId}</strong></li>
              <li><span>Vence</span><strong>{debtor.dueDate}</strong></li>
              <li><span>Movimientos</span><strong>{metrics.movementsCount}</strong></li>
            </ul>
            <div className="current-balance">
              <p>Saldo actual</p>
              <h4>{formatCurrency(debtor.currentBalance)}</h4>
            </div>
          </article>

          <article className="admin-panel action-card">
            <div className="action-section">
              <h3>Registrar pago</h3>
              <div className="form-grid-2">
                <div>
                  <div className="field-head">
                    <label className="text-sm font-medium text-gray-700">Monto pagado</label>
                    <span className="field-badge required">Obligatorio</span>
                  </div>
                  <input
                    type="number"
                    placeholder="Monto"
                    className="input-style"
                    value={paymentForm.amount}
                    onChange={(e) => setPaymentForm((prev) => ({ ...prev, amount: e.target.value }))}
                  />
                </div>
                <div>
                  <div className="field-head">
                    <label className="text-sm font-medium text-gray-700">Metodo</label>
                    <span className="field-badge required">Obligatorio</span>
                  </div>
                  <select
                    className="input-style"
                    value={paymentForm.method}
                    onChange={(e) => setPaymentForm((prev) => ({ ...prev, method: e.target.value as PaymentForm["method"] }))}
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Deposito">Deposito</option>
                  </select>
                </div>
                <div className="full-width">
                  <div className="field-head">
                    <label className="text-sm font-medium text-gray-700">Referencia</label>
                    <span className="field-badge optional">Opcional</span>
                  </div>
                  <input
                    className="input-style"
                    placeholder="No. recibo o comprobante"
                    value={paymentForm.reference}
                    onChange={(e) => setPaymentForm((prev) => ({ ...prev, reference: e.target.value }))}
                  />
                </div>
              </div>
              <button onClick={registerPayment} className="btn btn-secondary">Registrar pago</button>
            </div>

            <div className="action-section">
              <h3>Aplicar mora</h3>
              <div className="form-grid-2">
                <input
                  type="number"
                  placeholder="Monto de mora"
                  className="input-style"
                  value={feeForm.amount}
                  onChange={(e) => setFeeForm((prev) => ({ ...prev, amount: e.target.value }))}
                />
                <input
                  placeholder="Motivo (por si acaso)"
                  className="input-style"
                  value={feeForm.reason}
                  onChange={(e) => setFeeForm((prev) => ({ ...prev, reason: e.target.value }))}
                />
              </div>
              <button onClick={applyLateFee} className="btn btn-danger">Aplicar mora</button>
            </div>
          </article>
        </section>
      )}
    </div>
  )
}

function formatCurrency(value: number) {
  return `RD$ ${value.toLocaleString()}`
}

function MetricCard({
  title,
  value,
  accent,
  danger,
}: {
  title: string
  value: string
  accent?: boolean
  danger?: boolean
}) {
  return (
    <div className="metric-item">
      <p>{title}</p>
      <h3 className={danger ? "danger" : accent ? "accent" : ""}>{value}</h3>
    </div>
  )
}
