"use client"

import { useState } from "react"
import { useToast } from "@/components/ui/toast"

const defaults = {
  nombreComercial: "Larimar Prestamos",
  razonSocial: "",
  rnc: "",
  telefonoPrincipal: "",
  correoOficial: "",
  direccionFiscal: "",
  moneda: "DOP",
  tasaMora: 5,
  recordatorioDias: 3,
  whatsapp: "",
  contactoSecundario: "",
  sitioWeb: "",
}

export default function SettingsPage() {
  const { showToast } = useToast()
  const [form, setForm] = useState(defaults)
  const [notificaciones, setNotificaciones] = useState(true)

  const updateField = (key: keyof typeof defaults, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const guardar = () => {
    const missing: string[] = []
    if (!form.nombreComercial.trim()) missing.push("Nombre comercial")
    if (!form.razonSocial.trim()) missing.push("Razon social")
    if (!form.rnc.trim()) missing.push("RNC")
    if (!form.telefonoPrincipal.trim()) missing.push("Telefono principal")
    if (!form.correoOficial.trim()) missing.push("Correo oficial")
    if (!form.direccionFiscal.trim()) missing.push("Direccion fiscal")
    if (missing.length > 0) {
      showToast(`Faltan datos obligatorios de empresa: ${missing.join(", ")}`, "error")
      return
    }
    showToast("Configuracion de empresa guardada.", "success")
  }

  const reset = () => {
    setForm(defaults)
    setNotificaciones(true)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Configuracion</h2>
        <p className="mt-2 text-gray-600">Datos precisos de empresa para operar prestamos y reportes.</p>
      </div>

      <div className="admin-panel space-y-6">
        <h3 className="text-lg font-semibold text-[#0F2A3D]">Datos legales y operativos</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Nombre comercial" required value={form.nombreComercial} onChange={(v) => updateField("nombreComercial", v)} />
          <Field label="Razon social" required value={form.razonSocial} onChange={(v) => updateField("razonSocial", v)} />
          <Field label="RNC" required value={form.rnc} onChange={(v) => updateField("rnc", v)} />
          <Field label="Telefono principal" required value={form.telefonoPrincipal} onChange={(v) => updateField("telefonoPrincipal", v)} />
          <Field label="Correo oficial" required value={form.correoOficial} onChange={(v) => updateField("correoOficial", v)} />
          <Field label="Direccion fiscal" required value={form.direccionFiscal} onChange={(v) => updateField("direccionFiscal", v)} />
        </div>

        <h3 className="text-lg font-semibold text-[#0F2A3D]">Parametros financieros</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Moneda</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <select className="input-style" value={form.moneda} onChange={(e) => updateField("moneda", e.target.value)}>
              <option value="DOP">DOP - Peso Dominicano</option>
              <option value="USD">USD - Dolar</option>
            </select>
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Tasa de mora (%)</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input type="number" className="input-style" value={form.tasaMora} onChange={(e) => updateField("tasaMora", Number(e.target.value))} />
          </div>
          <div>
            <div className="field-head">
              <label className="text-sm font-medium text-gray-700">Dias recordatorio</label>
              <span className="field-badge required">Obligatorio</span>
            </div>
            <input type="number" className="input-style" value={form.recordatorioDias} onChange={(e) => updateField("recordatorioDias", Number(e.target.value))} />
          </div>
        </div>

        <h3 className="text-lg font-semibold text-[#0F2A3D]">Respaldo (por si acaso)</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="WhatsApp" optional value={form.whatsapp} onChange={(v) => updateField("whatsapp", v)} />
          <Field label="Contacto secundario" optional value={form.contactoSecundario} onChange={(v) => updateField("contactoSecundario", v)} />
          <Field label="Sitio web" optional value={form.sitioWeb} onChange={(v) => updateField("sitioWeb", v)} />
        </div>

        <div className="admin-actions border-t pt-6">
          <button className={`btn ${notificaciones ? "btn-secondary" : "btn-ghost"}`} onClick={() => setNotificaciones((prev) => !prev)}>
            {notificaciones ? "Notificaciones activas" : "Notificaciones inactivas"}
          </button>
          <button className="btn btn-primary" onClick={guardar}>Guardar cambios</button>
          <button className="btn btn-ghost" onClick={reset}>Restablecer</button>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  required,
  optional,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  optional?: boolean
}) {
  return (
    <div>
      <div className="field-head">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        {required && <span className="field-badge required">Obligatorio</span>}
        {optional && <span className="field-badge optional">Opcional</span>}
      </div>
      <input className="input-style" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
