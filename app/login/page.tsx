"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/toast"

export default function LoginPage() {
  const router = useRouter()
  const { showToast } = useToast()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    // Simulación de login
    if (email === "admin@larimar.com" && password === "123456") {
      router.push("/dashboard")
    } else {
      showToast("Credenciales incorrectas.", "error")
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0F2A3D] via-[#1CA7C8] to-[#0A192F]">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        <h2 className="text-2xl font-bold text-center text-[#0F2A3D]">
          Iniciar Sesión
        </h2>

        <p className="text-center text-sm text-gray-500 mt-2">
          Accede al panel administrativo
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">

          <div>
            <label className="text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-[#1CA7C8] focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <input
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-[#1CA7C8] focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0F2A3D] py-3 font-semibold text-white transition hover:bg-[#1CA7C8]"
          >
            Entrar
          </button>

        </form>

      </div>
    </main>
  )
}
