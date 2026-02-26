"use client"

import { useState } from "react"
import { useToast } from "@/components/ui/toast"

interface Garantia {
  id: number
  cliente: string
  cedula: string
  tipo: string
  descripcion: string
  valor: number
  estado: "Activa" | "Liberada"
  ubicacion?: string
}

const initialData: Garantia[] = [
  {
    id: 1,
    cliente: "Jose R.",
    cedula: "001-1234567-8",
    tipo: "Vehiculo",
    descripcion: "Toyota Vitz 2018",
    valor: 220000,
    estado: "Activa",
  },
]

export default function CollateralPage() {
  const { showToast } = useToast()
  const [garantias, setGarantias] = useState(initialData)
  const [cliente, setCliente] = useState("")
  const [cedula, setCedula] = useState("")
  const [tipo, setTipo] = useState("Vehiculo")
  const [descripcion, setDescripcion] = useState("")
  const [valor, setValor] = useState("")
  const [ubicacion, setUbicacion] = useState("")

  const addGarantia = () => {
    const amount = Number(valor)
    const missing: string[] = []
    if (!cliente.trim()) missing.push("Cliente")
    if (!cedula.trim()) missing.push("Cedula")
    if (!tipo) missing.push("Tipo")
    if (!descripcion.trim()) missing.push("Descripcion")
    if (!amount || amount <= 0) missing.push("Valor estimado")

    if (missing.length > 0) {
      showToast(`Faltan datos obligatorios: ${missing.join(", ")}`, "error")
      return
    }

    setGarantias((prev) => [
      {
        id: Date.now(),
        cliente: cliente.trim(),
        cedula: cedula.trim(),
        tipo,
        descripcion: descripcion.trim(),
        valor: amount,
        estado: "Activa",
        ubicacion: ubicacion.trim() || undefined,
      },
      ...prev,
    ])
    setCliente("")
    setCedula("")
    setDescripcion("")
    setValor("")
    setUbicacion("")
    showToast("Garantia registrada correctamente.", "success")
  }

  const liberar = (id: number) => {
    setGarantias((prev) => prev.map((item) => (item.id === id ? { ...item, estado: "Liberada" } : item)))
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Garantias</h2>
        <p className="mt-2 text-gray-600">Pide identificacion, bien y valor. Lo demas queda por si acaso.</p>
      </div>
      <div className="mobile-desktop-note">
        Gestion de garantias optimizada para escritorio por el nivel de detalle y seguimiento requerido.
      </div>

      <div className="admin-panel">
        <h3 className="mb-4 text-lg font-semibold text-[#0F2A3D]">Nueva garantia</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Cliente</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={cliente} onChange={(e) => setCliente(e.target.value)} className="input-style" placeholder="Nombre cliente" />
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
              <label className="text-sm font-medium text-gray-700">Tipo de garantia</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="input-style">
              <option>Vehiculo</option>
              <option>Electrodomesticos</option>
              <option>Propiedad</option>
            </select>
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Descripcion</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="input-style" placeholder="Marca, modelo, serie" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Valor estimado</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} className="input-style" placeholder="200000" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Ubicacion del bien</label>
              <span className="field-badge optional">Opcional</span>
            </div>
            <input value={ubicacion} onChange={(e) => setUbicacion(e.target.value)} className="input-style" placeholder="Por si acaso" />
          </div>
        </div>
        <div className="pt-4">
          <button onClick={addGarantia} className="btn btn-primary">Registrar garantia</button>
        </div>
      </div>

      <div className="admin-panel hidden md:block overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Cedula</th>
              <th>Bien</th>
              <th>Valor</th>
              <th>Estado</th>
              <th>Accion</th>
            </tr>
          </thead>
          <tbody>
            {garantias.map((item) => (
              <tr key={item.id}>
                <td>{item.cliente}</td>
                <td>{item.cedula}</td>
                <td>{item.tipo}: {item.descripcion}</td>
                <td>RD$ {item.valor.toLocaleString()}</td>
                <td>
                  <span className={`status-pill ${item.estado === "Activa" ? "active" : "closed"}`}>{item.estado}</span>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => liberar(item.id)} disabled={item.estado === "Liberada"}>
                    Liberar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {garantias.map((item) => (
          <div key={item.id} className="admin-panel space-y-3">
            <p className="text-sm font-semibold text-[#0F2A3D]">{item.cliente}</p>
            <p className="text-sm"><strong>Cedula:</strong> {item.cedula}</p>
            <p className="text-sm"><strong>Bien:</strong> {item.tipo}: {item.descripcion}</p>
            <p className="text-sm"><strong>Valor:</strong> RD$ {item.valor.toLocaleString()}</p>
            <span className={`status-pill ${item.estado === "Activa" ? "active" : "closed"}`}>{item.estado}</span>
            <button className="btn btn-danger w-full" onClick={() => liberar(item.id)} disabled={item.estado === "Liberada"}>
              Liberar
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
