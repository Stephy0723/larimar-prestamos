"use client"

import { useState } from "react"
import { useToast } from "@/components/ui/toast"

const modules = ["Clientes", "Prestamos", "Pagos", "Documentos", "Reportes", "Configuracion"]

export default function PermissionsPage() {
  const { showToast } = useToast()
  const [role, setRole] = useState("Supervisor")
  const [responsable, setResponsable] = useState("")
  const [correo, setCorreo] = useState("")
  const [permisos, setPermisos] = useState<Record<string, boolean>>({
    Clientes: true,
    Prestamos: true,
    Pagos: true,
    Documentos: true,
    Reportes: false,
    Configuracion: false,
  })

  const toggle = (module: string) => {
    setPermisos((prev) => ({ ...prev, [module]: !prev[module] }))
  }

  const aplicarPlantilla = (name: "Basico" | "Admin") => {
    if (name === "Basico") {
      setPermisos({
        Clientes: true,
        Prestamos: false,
        Pagos: true,
        Documentos: true,
        Reportes: false,
        Configuracion: false,
      })
      return
    }
    setPermisos({
      Clientes: true,
      Prestamos: true,
      Pagos: true,
      Documentos: true,
      Reportes: true,
      Configuracion: true,
    })
  }

  const guardar = () => {
    if (!responsable.trim() || !correo.trim()) {
      showToast("Faltan datos obligatorios: Responsable y correo de control.", "error")
      return
    }
    showToast(`Permisos guardados para ${role}.`, "success")
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Permisos</h2>
        <p className="mt-2 text-gray-600">Define acceso por rol y responsable autorizado.</p>
      </div>

      <div className="admin-panel space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Rol</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <select className="input-style" value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Supervisor</option>
              <option>Cajero</option>
              <option>Administrador</option>
            </select>
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Responsable</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={responsable} onChange={(e) => setResponsable(e.target.value)} className="input-style" placeholder="Nombre de quien autoriza" />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Correo de control</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input value={correo} onChange={(e) => setCorreo(e.target.value)} className="input-style" placeholder="auditoria@empresa.com" />
          </div>
        </div>

        <div className="admin-actions">
          <button className="btn btn-ghost" onClick={() => aplicarPlantilla("Basico")}>Plantilla basica</button>
          <button className="btn btn-secondary" onClick={() => aplicarPlantilla("Admin")}>Plantilla admin</button>
        </div>

        <div className="space-y-3">
          {modules.map((module) => (
            <div key={module} className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
              <span className="font-medium text-[#0F2A3D]">{module}</span>
              <button onClick={() => toggle(module)} className={`btn ${permisos[module] ? "btn-secondary" : "btn-ghost"}`}>
                {permisos[module] ? "Permitido" : "Bloqueado"}
              </button>
            </div>
          ))}
        </div>

        <button className="btn btn-primary" onClick={guardar}>Guardar permisos</button>
      </div>
    </div>
  )
}
