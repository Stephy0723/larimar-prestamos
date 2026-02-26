"use client"

import { useState } from "react"
import { useToast } from "@/components/ui/toast"

interface DocumentItem {
  id: number
  cliente: string
  cedula: string
  nombre: string
  tipo: string
  estado: "Pendiente" | "Aprobado"
  referencia?: string
}

const initialDocs: DocumentItem[] = [
  {
    id: 1,
    cliente: "Jose R.",
    cedula: "001-1234567-8",
    nombre: "Contrato principal",
    tipo: "Contrato",
    estado: "Pendiente",
  },
]

export default function DocumentsPage() {
  const { showToast } = useToast()
  const [docs, setDocs] = useState(initialDocs)
  const [cliente, setCliente] = useState("")
  const [cedula, setCedula] = useState("")
  const [nombre, setNombre] = useState("")
  const [tipo, setTipo] = useState("Contrato")
  const [referencia, setReferencia] = useState("")

  const addDoc = () => {
    const missing: string[] = []
    if (!cliente.trim()) missing.push("Cliente")
    if (!cedula.trim()) missing.push("Cedula")
    if (!nombre.trim()) missing.push("Nombre documento")
    if (!tipo) missing.push("Tipo")

    if (missing.length > 0) {
      showToast(`Faltan datos obligatorios: ${missing.join(", ")}`, "error")
      return
    }

    setDocs((prev) => [
      {
        id: Date.now(),
        cliente: cliente.trim(),
        cedula: cedula.trim(),
        nombre: nombre.trim(),
        tipo,
        referencia: referencia.trim() || undefined,
        estado: "Pendiente",
      },
      ...prev,
    ])
    setNombre("")
    setReferencia("")
    showToast("Documento guardado correctamente.", "success")
  }

  const approve = (id: number) => {
    setDocs((prev) => prev.map((doc) => (doc.id === id ? { ...doc, estado: "Aprobado" } : doc)))
  }

  const download = (nombreDoc: string) => {
    showToast(`Descargando ${nombreDoc}`, "info")
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Documentos</h2>
        <p className="mt-2 text-gray-600">Captura documentos minimos y referencias opcionales.</p>
      </div>
      <div className="mobile-desktop-note">
        Para validar y revisar documentos en tabla amplia se recomienda abrir esta pantalla en escritorio.
      </div>

      <div className="admin-panel space-y-4">
        <h3 className="text-lg font-semibold text-[#0F2A3D]">Subir documento</h3>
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
              <label className="text-sm font-medium text-gray-700">Tipo</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="input-style">
              <option>Contrato</option>
              <option>Identidad</option>
              <option>Ingresos</option>
              <option>Garantia</option>
            </select>
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Nombre del archivo</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="input-style" placeholder="Ej: Cedula frontal" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Referencia externa</label>
              <span className="field-badge optional">Opcional</span>
            </div>
            <input value={referencia} onChange={(e) => setReferencia(e.target.value)} className="input-style" placeholder="No. expediente (por si acaso)" />
          </div>
          <div className="flex items-end">
            <button onClick={addDoc} className="btn btn-primary w-full">
              Guardar documento
            </button>
          </div>
        </div>
      </div>

      <div className="admin-panel hidden md:block overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Cedula</th>
              <th>Documento</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.cliente}</td>
                <td>{doc.cedula}</td>
                <td>{doc.nombre}</td>
                <td>{doc.tipo}</td>
                <td>
                  <span className={`status-pill ${doc.estado === "Aprobado" ? "active" : "pending"}`}>{doc.estado}</span>
                </td>
                <td>
                  <div className="admin-actions">
                    <button onClick={() => approve(doc.id)} disabled={doc.estado === "Aprobado"} className="btn btn-secondary">
                      Aprobar
                    </button>
                    <button onClick={() => download(doc.nombre)} className="btn btn-ghost">
                      Descargar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {docs.map((doc) => (
          <div key={doc.id} className="admin-panel space-y-3">
            <p className="text-sm font-semibold text-[#0F2A3D]">{doc.cliente}</p>
            <p className="text-sm"><strong>Cedula:</strong> {doc.cedula}</p>
            <p className="text-sm"><strong>Documento:</strong> {doc.nombre}</p>
            <p className="text-sm"><strong>Tipo:</strong> {doc.tipo}</p>
            <span className={`status-pill ${doc.estado === "Aprobado" ? "active" : "pending"}`}>{doc.estado}</span>
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => approve(doc.id)} disabled={doc.estado === "Aprobado"} className="btn btn-secondary">
                Aprobar
              </button>
              <button onClick={() => download(doc.nombre)} className="btn btn-ghost">
                Descargar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
