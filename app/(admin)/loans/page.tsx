"use client"

import { useMemo, useState } from "react"
import { useToast } from "@/components/ui/toast"

interface Loan {
  id: number
  cliente: string
  cedula: string
  monto: number
  plazoMeses: number
  tasa: number
  frecuencia: string
  estado: "Activo" | "Pendiente" | "Cerrado"
  destino?: string
}

const initialLoans: Loan[] = [
  {
    id: 101,
    cliente: "Jose R.",
    cedula: "001-1234567-8",
    monto: 65000,
    plazoMeses: 12,
    tasa: 3.2,
    frecuencia: "Mensual",
    estado: "Activo",
    destino: "Capital trabajo",
  },
  {
    id: 102,
    cliente: "Carla M.",
    cedula: "001-9876543-1",
    monto: 28000,
    plazoMeses: 6,
    tasa: 3.8,
    frecuencia: "Quincenal",
    estado: "Pendiente",
  },
]

export default function LoansPage() {
  const { showToast } = useToast()
  const [loans, setLoans] = useState<Loan[]>(initialLoans)
  const [cliente, setCliente] = useState("")
  const [cedula, setCedula] = useState("")
  const [monto, setMonto] = useState("")
  const [plazoMeses, setPlazoMeses] = useState("")
  const [tasa, setTasa] = useState("")
  const [frecuencia, setFrecuencia] = useState("Mensual")
  const [destino, setDestino] = useState("")
  const [garante, setGarante] = useState("")

  const totalActivo = useMemo(
    () => loans.filter((loan) => loan.estado === "Activo").reduce((acc, loan) => acc + loan.monto, 0),
    [loans]
  )

  const createLoan = () => {
    const amount = Number(monto)
    const term = Number(plazoMeses)
    const rate = Number(tasa)
    const requiredMissing: string[] = []
    if (!cliente.trim()) requiredMissing.push("Nombre cliente")
    if (!cedula.trim()) requiredMissing.push("Cedula")
    if (!amount || amount <= 0) requiredMissing.push("Monto")
    if (!term || term <= 0) requiredMissing.push("Plazo")
    if (!rate || rate <= 0) requiredMissing.push("Tasa")
    if (!frecuencia) requiredMissing.push("Frecuencia")

    if (requiredMissing.length > 0) {
      showToast(`Faltan datos obligatorios: ${requiredMissing.join(", ")}`, "error")
      return
    }

    setLoans((prev) => [
      {
        id: Date.now(),
        cliente: cliente.trim(),
        cedula: cedula.trim(),
        monto: amount,
        plazoMeses: term,
        tasa: rate,
        frecuencia,
        estado: "Pendiente",
        destino: destino.trim() || undefined,
      },
      ...prev,
    ])
    setCliente("")
    setCedula("")
    setMonto("")
    setPlazoMeses("")
    setTasa("")
    setFrecuencia("Mensual")
    setDestino("")
    setGarante("")
    showToast("Prestamo creado en estado pendiente.", "success")
  }

  const moveStatus = (id: number) => {
    setLoans((prev) =>
      prev.map((loan) => {
        if (loan.id !== id) return loan
        if (loan.estado === "Pendiente") return { ...loan, estado: "Activo" }
        if (loan.estado === "Activo") return { ...loan, estado: "Cerrado" }
        return loan
      })
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Prestamos</h2>
        <p className="mt-2 text-gray-600">Datos precisos para aprobar y desembolsar sin friccion.</p>
      </div>
      <div className="mobile-desktop-note">
        Vista movil resumida. Para gestionar tabla completa de prestamos y aprobaciones usa escritorio.
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="admin-panel">
          <p className="text-sm text-gray-500">Prestamos activos</p>
          <h3 className="mt-2 text-2xl font-bold text-[#0F2A3D]">{loans.filter((loan) => loan.estado === "Activo").length}</h3>
        </div>
        <div className="admin-panel">
          <p className="text-sm text-gray-500">Pendientes por aprobar</p>
          <h3 className="mt-2 text-2xl font-bold text-orange-500">{loans.filter((loan) => loan.estado === "Pendiente").length}</h3>
        </div>
        <div className="admin-panel">
          <p className="text-sm text-gray-500">Capital activo</p>
          <h3 className="mt-2 text-2xl font-bold text-[#1CA7C8]">RD$ {totalActivo.toLocaleString()}</h3>
        </div>
      </div>

      <div className="admin-panel space-y-4">
        <h3 className="text-lg font-semibold text-[#0F2A3D]">Nuevo prestamo</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Nombre cliente</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={cliente} onChange={(e) => setCliente(e.target.value)} className="input-style" placeholder="Nombre completo" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Cedula</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={cedula} onChange={(e) => setCedula(e.target.value)} className="input-style" placeholder="001-0000000-0" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Monto solicitado</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={monto} onChange={(e) => setMonto(e.target.value)} className="input-style" type="number" placeholder="50000" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Plazo (meses)</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={plazoMeses} onChange={(e) => setPlazoMeses(e.target.value)} className="input-style" type="number" placeholder="12" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Tasa mensual (%)</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={tasa} onChange={(e) => setTasa(e.target.value)} className="input-style" type="number" placeholder="3.5" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Frecuencia de pago</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <select value={frecuencia} onChange={(e) => setFrecuencia(e.target.value)} className="input-style">
              <option>Semanal</option>
              <option>Quincenal</option>
              <option>Mensual</option>
            </select>
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Destino del prestamo</label>
              <span className="field-badge optional">Opcional</span>
            </div>
            <input value={destino} onChange={(e) => setDestino(e.target.value)} className="input-style" placeholder="Capital trabajo (por si acaso)" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Nombre de garante</label>
              <span className="field-badge optional">Opcional</span>
            </div>
            <input value={garante} onChange={(e) => setGarante(e.target.value)} className="input-style" placeholder="Solo si aplica" />
          </div>
          <div className="flex items-end">
            <button onClick={createLoan} className="btn btn-primary w-full">
              Crear prestamo
            </button>
          </div>
        </div>
      </div>

      <div className="admin-panel hidden md:block overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Cedula</th>
              <th>Monto</th>
              <th>Plan</th>
              <th>Estado</th>
              <th>Accion</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.id}</td>
                <td>{loan.cliente}</td>
                <td>{loan.cedula}</td>
                <td>RD$ {loan.monto.toLocaleString()}</td>
                <td>{loan.plazoMeses}m / {loan.tasa}% / {loan.frecuencia}</td>
                <td>
                  <span className={`status-pill ${loan.estado === "Activo" ? "active" : loan.estado === "Pendiente" ? "pending" : "closed"}`}>
                    {loan.estado}
                  </span>
                </td>
                <td>
                  <button onClick={() => moveStatus(loan.id)} disabled={loan.estado === "Cerrado"} className="btn btn-ghost">
                    {loan.estado === "Pendiente" ? "Aprobar" : loan.estado === "Activo" ? "Cerrar" : "Finalizado"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {loans.map((loan) => (
          <div key={loan.id} className="admin-panel space-y-3">
            <p className="text-sm font-semibold text-[#0F2A3D]">{loan.cliente}</p>
            <p className="text-sm"><strong>Cedula:</strong> {loan.cedula}</p>
            <p className="text-sm"><strong>Monto:</strong> RD$ {loan.monto.toLocaleString()}</p>
            <p className="text-sm"><strong>Plan:</strong> {loan.plazoMeses}m / {loan.tasa}% / {loan.frecuencia}</p>
            <span className={`status-pill ${loan.estado === "Activo" ? "active" : loan.estado === "Pendiente" ? "pending" : "closed"}`}>
              {loan.estado}
            </span>
            <button onClick={() => moveStatus(loan.id)} disabled={loan.estado === "Cerrado"} className="btn btn-ghost w-full">
              {loan.estado === "Pendiente" ? "Aprobar" : loan.estado === "Activo" ? "Cerrar" : "Finalizado"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
