interface StatCardProps {
  title: string
  value: string | number
  description?: string
  className?: string
}

export default function StatCard({
  title,
  value,
  description,
  className = "",
}: StatCardProps) {
  return (
    <div className={`rounded-lg bg-white p-6 shadow-sm border border-gray-200 ${className}`}>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      {description && (
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      )}
    </div>
  )
}
