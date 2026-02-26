"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"
import {
  LayoutDashboard,
  Users,
  HandCoins,
  CreditCard,
  FileText,
  Shield,
  BarChart3,
  Settings,
  KeyRound,
  ChevronsLeft,
  ChevronsRight,
  CircleDollarSign,
  X,
} from "lucide-react"
import "./admin-nav.css"

interface SidebarProps {
  collapsed: boolean
  setCollapsed: (value: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (value: boolean) => void
}

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Clientes", href: "/clients", icon: Users },
  { label: "Prestamos", href: "/loans", icon: HandCoins },
  { label: "Pagos", href: "/payments", icon: CreditCard },
  { label: "Documentos", href: "/documents", icon: FileText },
  { label: "Garantias", href: "/collateral", icon: Shield },
  { label: "Reportes", href: "/reports", icon: BarChart3 },
  { label: "Configuracion", href: "/settings", icon: Settings },
  { label: "Permisos", href: "/permissions", icon: KeyRound },
]

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  const pathname = usePathname()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname, setMobileOpen])

  return (
    <>
      <button
        className={`sidebar-overlay ${mobileOpen ? "show" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-label="cerrar menu lateral"
      />
      <aside className={`admin-sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-mobile-open" : ""}`}>
        <button className="sidebar-mobile-close" onClick={() => setMobileOpen(false)} aria-label="cerrar menu">
          <X size={16} />
        </button>
      <div className="sidebar-brand">
        <div className="brand-mark">
          <CircleDollarSign size={18} />
        </div>
        {!collapsed && (
          <div>
            <p className="brand-title">Larimar</p>
            <p className="brand-subtitle">Finanzas y prestamos</p>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="collapse-btn" aria-label="contraer menu">
          {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        </button>
      </div>

      {!collapsed && (
        <div className="sidebar-kpi">
          <p className="kpi-label">Cartera activa</p>
          <h4>RD$ 3,820,000</h4>
          <span className="kpi-trend">+6.4% vs mes anterior</span>
        </div>
      )}

      <nav className="sidebar-nav">
        {nav.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link key={item.href} href={item.href} className={`sidebar-link ${active ? "active" : ""}`}>
              <Icon size={19} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {!collapsed && (
        <div className="sidebar-footer">
          <p>Riesgo PAR30: 4.8%</p>
          <p>Actualizado: 19 Feb 2026</p>
        </div>
      )}
      </aside>
    </>
  )
}
