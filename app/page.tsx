import Link from "next/link"

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F2A3D] via-[#1CA7C8] to-[#0A192F]">

      {/* Efecto blur decorativo */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky-400 opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-800 opacity-40 blur-3xl"></div>

      <div className="relative z-10 text-center text-white px-6">

        <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-lg">
          Larimar Préstamos 💎
        </h1>

        <p className="mt-4 text-lg text-sky-100">
          Plataforma financiera moderna y segura
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/login"
            className="rounded-2xl bg-white px-8 py-3 font-semibold text-[#0F2A3D] shadow-lg transition hover:scale-105"
          >
            Iniciar Sesión
          </Link>

          <Link
            href="/dashboard"
            className="rounded-2xl border border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-[#0F2A3D]"
          >
            Ver Demo
          </Link>
        </div>

      </div>
    </main>
  )
}
