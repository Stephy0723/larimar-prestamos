"use client"

import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import {
  CalendarDays,
  Bell,
  Search,
  PanelLeftOpen,
  PanelLeftClose,
  UserCircle2,
  LogOut,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react"
import "./admin-nav.css"

interface TopbarProps {
  collapsed: boolean
  setCollapsed: (value: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (value: boolean) => void
}

const quickRoutes = [
  { label: "Dashboard", href: "/dashboard", keywords: ["inicio", "resumen", "metricas"], description: "KPIs y estado general" },
  { label: "Clientes", href: "/clients", keywords: ["cliente", "cedula", "expediente"], description: "Expedientes y datos base" },
  { label: "Prestamos", href: "/loans", keywords: ["prestamo", "aprobacion", "desembolso"], description: "Solicitudes y contratos" },
  { label: "Pagos", href: "/payments", keywords: ["pago", "cobro", "mora"], description: "Cobranza y movimientos" },
  { label: "Documentos", href: "/documents", keywords: ["archivo", "contrato", "subir"], description: "Carga y control documental" },
  { label: "Garantias", href: "/collateral", keywords: ["garantia", "respaldo"], description: "Respaldo y validacion" },
  { label: "Reportes", href: "/reports", keywords: ["reporte", "analisis", "riesgo"], description: "Analisis financiero" },
  { label: "Configuracion", href: "/settings", keywords: ["ajustes", "sistema"], description: "Parametros del sistema" },
  { label: "Permisos", href: "/permissions", keywords: ["usuarios", "roles", "acceso"], description: "Roles y seguridad" },
]

const alerts = [
  { id: 1, text: "2 contratos vencen en menos de 24h", href: "/payments" },
  { id: 2, text: "1 expediente pendiente de documento", href: "/documents" },
  { id: 3, text: "PAR30 subio 0.3% esta semana", href: "/reports" },
]

export default function Topbar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: TopbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const today = new Date().toLocaleDateString("es-DO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
  const [query, setQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [showAlerts, setShowAlerts] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [unreadCount, setUnreadCount] = useState(alerts.length)
  const searchRef = useRef<HTMLFormElement>(null)
  const alertsRef = useRef<HTMLDivElement>(null)
  const userRef = useRef<HTMLDivElement>(null)

  const currentModule = useMemo(
    () => quickRoutes.find((item) => item.href === pathname)?.label ?? "Panel",
    [pathname]
  )

  const filteredRoutes = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return quickRoutes.slice(0, 6)
    return quickRoutes.filter((item) =>
      [item.label, item.href, ...item.keywords].join(" ").toLowerCase().includes(term)
    ).slice(0, 6)
  }, [query])

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (searchRef.current && !searchRef.current.contains(target)) {
        setShowSearch(false)
      }
      if (alertsRef.current && !alertsRef.current.contains(target)) {
        setShowAlerts(false)
      }
      if (userRef.current && !userRef.current.contains(target)) {
        setShowUserMenu(false)
      }
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowSearch(false)
        setShowAlerts(false)
        setShowUserMenu(false)
        setMobileSearchOpen(false)
      }
    }

    document.addEventListener("mousedown", onClickOutside)
    document.addEventListener("keydown", onEscape)

    return () => {
      document.removeEventListener("mousedown", onClickOutside)
      document.removeEventListener("keydown", onEscape)
    }
  }, [])

  const goToRoute = (href: string) => {
    router.push(href)
    setShowAlerts(false)
    setShowUserMenu(false)
    setShowSearch(false)
    setMobileSearchOpen(false)
  }

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    const firstMatch = filteredRoutes[0]
    if (firstMatch) {
      goToRoute(firstMatch.href)
      return
    }
    goToRoute(`/clients?query=${encodeURIComponent(trimmed)}`)
  }

  return (
    <>
    <header className={`admin-topbar ${mobileOpen ? "is-hidden-on-mobile" : ""}`}>
      <div className="topbar-left">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="topbar-toggle desktop-only"
          aria-label="expandir menu escritorio"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="topbar-toggle mobile-only"
          aria-label="abrir menu movil"
        >
          <PanelLeftOpen size={18} />
        </button>

        <div className="topbar-module-chip">{currentModule}</div>

        <form className="topbar-search" onSubmit={submitSearch} ref={searchRef}>
          <Search size={16} />
          <input
            placeholder="Buscar modulo o cliente..."
            value={query}
            onFocus={() => setShowSearch(true)}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowSearch(true)
            }}
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="limpiar busqueda">
              <X size={14} />
            </button>
          )}
          {showSearch && (
            <div className="search-dropdown">
              {filteredRoutes.length === 0 && <p className="search-empty">Sin coincidencias. Presiona Enter para buscar en clientes.</p>}
              {filteredRoutes.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  className="search-item"
                  onClick={() => goToRoute(item.href)}
                >
                  <span>{item.label}</span>
                  <small>{item.description}</small>
                </button>
              ))}
            </div>
          )}
        </form>

        <button className="topbar-toggle mobile-search-btn mobile-only" onClick={() => setMobileSearchOpen(true)} aria-label="buscar">
          <Search size={17} />
        </button>
      </div>

      <div className="topbar-right">
        <div className="topbar-chip">
          <CalendarDays size={14} />
          <span>{today}</span>
        </div>
        <div className="topbar-chip strong">
          <span>Caja abierta</span>
        </div>
        <div className="topbar-dropdown-wrap" ref={alertsRef}>
          <button
            className="topbar-icon"
            aria-label="notificaciones"
            onClick={() => setShowAlerts((prev) => !prev)}
          >
            <Bell size={16} />
            {unreadCount > 0 && <span>{unreadCount}</span>}
          </button>
          {showAlerts && (
            <div className="topbar-dropdown alerts-dropdown">
              <div className="dropdown-head">
                <p>Notificaciones</p>
                <button type="button" onClick={() => setUnreadCount(0)}>Marcar leidas</button>
              </div>
              <div className="dropdown-list">
                {alerts.map((alert) => (
                  <button key={alert.id} type="button" onClick={() => goToRoute(alert.href)}>
                    {alert.text}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="topbar-user topbar-dropdown-wrap" ref={userRef}>
          <div className="avatar" />
          <div>
            <p>Admin General</p>
            <small>Supervisor de credito</small>
          </div>
          <button className="user-menu-btn" onClick={() => setShowUserMenu((prev) => !prev)} aria-label="menu de usuario">
            <UserCircle2 size={18} />
          </button>
          {showUserMenu && (
            <div className="topbar-dropdown user-dropdown">
              <button type="button" onClick={() => goToRoute("/settings")}>
                <Settings size={15} />
                Configuracion
              </button>
              <button type="button" onClick={() => goToRoute("/permissions")}>
                <ShieldCheck size={15} />
                Permisos y roles
              </button>
              <button type="button" onClick={() => goToRoute("/login")} className="danger-option">
                <LogOut size={15} />
                Cerrar sesion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
    {mobileSearchOpen && (
      <div className="mobile-search-overlay">
        <div className="mobile-search-card">
          <div className="mobile-search-head">
            <strong>Busqueda rapida</strong>
            <button type="button" onClick={() => setMobileSearchOpen(false)} aria-label="cerrar">
              <X size={16} />
            </button>
          </div>
          <form className="mobile-search-form" onSubmit={submitSearch}>
            <Search size={16} />
            <input
              autoFocus
              placeholder="Buscar modulo..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <div className="mobile-search-results">
            {filteredRoutes.map((item) => (
              <button key={`mobile-${item.href}`} type="button" onClick={() => goToRoute(item.href)}>
                <span>{item.label}</span>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    )}
    </>
  )
}
