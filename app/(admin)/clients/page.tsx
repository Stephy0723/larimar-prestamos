"use client"

import { useState } from "react"
import { useToast } from "@/components/ui/toast"

interface ClienteForm {
  nombre: string
  cedula: string
  fechaNacimiento: string
  telefono: string
  correo: string
  direccion: string
  tipoEmpleo: string
  empresa: string
  ingresoMensual: string
  tiempoLaborando: string
  tipoContrato: string
  fechaInicio: string
  fechaFin: string
  referencia1: string
  referencia2: string
  telefonoAlterno: string
  notaRiesgo: string
  cedulaFrontal: File | null
  cedulaTrasera: File | null
}

const initialForm: ClienteForm = {
  nombre: "",
  cedula: "",
  fechaNacimiento: "",
  telefono: "",
  correo: "",
  direccion: "",
  tipoEmpleo: "",
  empresa: "",
  ingresoMensual: "",
  tiempoLaborando: "",
  tipoContrato: "",
  fechaInicio: "",
  fechaFin: "",
  referencia1: "",
  referencia2: "",
  telefonoAlterno: "",
  notaRiesgo: "",
  cedulaFrontal: null,
  cedulaTrasera: null,
}

export default function ClientsPage() {
  const { showToast } = useToast()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<ClienteForm>(initialForm)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    const files = "files" in e.target ? e.target.files : null
    if (files && files.length > 0) {
      setForm((prev) => ({ ...prev, [name]: files[0] }))
      return
    }
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const requiredByStep = {
    1: [
      ["nombre", "Nombre completo"],
      ["cedula", "Cedula"],
      ["telefono", "Telefono principal"],
      ["direccion", "Direccion"],
      ["cedulaFrontal", "Cedula frontal"],
      ["cedulaTrasera", "Cedula trasera"],
    ],
    2: [
      ["tipoEmpleo", "Tipo de empleo"],
      ["ingresoMensual", "Ingreso mensual"],
    ],
    3: [
      ["tipoContrato", "Tipo de contrato"],
      ["fechaInicio", "Fecha de inicio"],
      ["fechaFin", "Fecha de fin"],
    ],
  }

  const getMissing = (currentStep: number) => {
    const config = requiredByStep[currentStep as keyof typeof requiredByStep] ?? []
    return config.filter(([key]) => {
      const value = form[key as keyof ClienteForm]
      if (value instanceof File) return false
      return value === null || value === ""
    })
  }

  const nextStep = () => {
    const missing = getMissing(step)
    if (missing.length > 0) {
      showToast(`Faltan datos obligatorios: ${missing.map(([, label]) => label).join(", ")}`, "error")
      return
    }
    if (step < 4) setStep((prev) => prev + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1)
  }

  const canSave = [1, 2, 3].every((s) => getMissing(s).length === 0)

  const handleSubmit = () => {
    if (!canSave) {
      showToast("Completa todos los datos obligatorios antes de guardar.", "error")
      return
    }
    console.log("Cliente guardado:", form)
    showToast("Cliente guardado correctamente.", "success")
    setStep(1)
    setForm(initialForm)
  }

  return (
    <div className="w-full space-y-10">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F2A3D]">Gestion de Clientes</h2>
        <p className="mt-2 text-gray-600">Pide solo lo necesario y deja extras por si acaso.</p>
      </div>
      <div className="mobile-desktop-note">
        Formulario extenso. En movil se recomienda revisar y completar el expediente en escritorio para mejor control.
      </div>

      <div className="w-full space-y-8 md:space-y-12 rounded-3xl border border-gray-200 bg-white p-4 md:p-8 lg:p-12 shadow-xl">
        <div className="max-w-3xl overflow-x-auto">
          <div className="flex min-w-[520px] items-center justify-between">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex flex-1 items-center">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full font-semibold ${
                  step === num
                    ? "bg-[#1CA7C8] text-white"
                    : step > num
                    ? "bg-[#0F2A3D] text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {num}
              </div>
              {num < 4 && (
                <div className={`mx-4 h-1 flex-1 ${step > num ? "bg-[#1CA7C8]" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
          </div>
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Datos personales</h3>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <input name="nombre" placeholder="Nombre completo" className="input-style" value={form.nombre} onChange={handleChange} />
              <input name="cedula" placeholder="Cedula" className="input-style" value={form.cedula} onChange={handleChange} />
              <input type="date" name="fechaNacimiento" className="input-style" value={form.fechaNacimiento} onChange={handleChange} />
            </div>

            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Contacto</h3>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <input name="telefono" placeholder="Telefono principal" className="input-style" value={form.telefono} onChange={handleChange} />
              <input name="direccion" placeholder="Direccion de residencia" className="input-style" value={form.direccion} onChange={handleChange} />
              <div className="field-head">
                <label className="text-sm font-medium text-gray-700">Correo y telefono alterno</label>
                <span className="field-badge optional">Opcional</span>
              </div>
              <input name="correo" placeholder="Correo electronico" className="input-style" value={form.correo} onChange={handleChange} />
              <input name="telefonoAlterno" placeholder="Telefono alterno (por si acaso)" className="input-style" value={form.telefonoAlterno} onChange={handleChange} />
            </div>

            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Documentacion</h3>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <input type="file" name="cedulaFrontal" className="input-style" onChange={handleChange} />
              <input type="file" name="cedulaTrasera" className="input-style" onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Ingreso y empleo</h3>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <select name="tipoEmpleo" className="input-style" value={form.tipoEmpleo} onChange={handleChange}>
                <option value="">Tipo de empleo</option>
                <option>Empleado</option>
                <option>Independiente</option>
                <option>Negocio propio</option>
              </select>
              <input name="ingresoMensual" type="number" placeholder="Ingreso mensual promedio" className="input-style" value={form.ingresoMensual} onChange={handleChange} />
            </div>

            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Detalle laboral</h3>
                <span className="field-badge optional">Opcional</span>
              </div>
              <input name="empresa" placeholder="Empresa o negocio" className="input-style" value={form.empresa} onChange={handleChange} />
              <input name="tiempoLaborando" placeholder="Tiempo laborando" className="input-style" value={form.tiempoLaborando} onChange={handleChange} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Contrato</h3>
                <span className="field-badge required">Obligatorio</span>
              </div>
              <select name="tipoContrato" className="input-style" value={form.tipoContrato} onChange={handleChange}>
                <option value="">Tipo de contrato</option>
                <option>Pagare</option>
                <option>Contrato simple</option>
                <option>Contrato con garantia</option>
              </select>
              <input type="date" name="fechaInicio" className="input-style" value={form.fechaInicio} onChange={handleChange} />
              <input type="date" name="fechaFin" className="input-style" value={form.fechaFin} onChange={handleChange} />
            </div>

            <div className="space-y-6">
              <div className="field-head">
                <h3 className="font-semibold text-[#0F2A3D]">Referencias y notas</h3>
                <span className="field-badge optional">Opcional</span>
              </div>
              <input name="referencia1" placeholder="Referencia 1" className="input-style" value={form.referencia1} onChange={handleChange} />
              <input name="referencia2" placeholder="Referencia 2 (por si acaso)" className="input-style" value={form.referencia2} onChange={handleChange} />
              <textarea
                name="notaRiesgo"
                placeholder="Nota interna de riesgo (por si acaso)"
                className="input-style min-h-24"
                value={form.notaRiesgo}
                onChange={handleChange}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="admin-panel space-y-4">
              <h3 className="font-semibold text-[#0F2A3D]">Resumen del cliente</h3>
              <p><strong>Nombre:</strong> {form.nombre || "-"}</p>
              <p><strong>Cedula:</strong> {form.cedula || "-"}</p>
              <p><strong>Telefono:</strong> {form.telefono || "-"}</p>
              <p><strong>Ingreso:</strong> {form.ingresoMensual || "-"}</p>
              <p><strong>Contrato:</strong> {form.tipoContrato || "-"}</p>
              <p><strong>Fecha inicio:</strong> {form.fechaInicio || "-"}</p>
            </div>

            <div className="admin-panel space-y-4">
              <h3 className="font-semibold text-[#0F2A3D]">Validacion</h3>
              <p>{form.cedulaFrontal ? "Cedula frontal cargada" : "Falta cedula frontal"}</p>
              <p>{form.cedulaTrasera ? "Cedula trasera cargada" : "Falta cedula trasera"}</p>
              <p>{canSave ? "Expediente minimo completo" : "Aun faltan datos obligatorios"}</p>
              <ul className="muted-list">
                <li>Solo se exige lo minimo para evaluar y desembolsar.</li>
                <li>Los datos opcionales quedan para contingencias.</li>
              </ul>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between border-t pt-6">
          {step > 1 && (
            <button onClick={prevStep} className="btn btn-ghost w-full sm:w-auto">
              Atras
            </button>
          )}
          {step < 4 ? (
            <button onClick={nextStep} className="btn btn-secondary w-full sm:w-auto sm:ml-auto">
              Siguiente
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn btn-primary w-full sm:w-auto sm:ml-auto" disabled={!canSave}>
              Guardar Cliente
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
