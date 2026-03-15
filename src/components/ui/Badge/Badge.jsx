export default function Badge({ children, variant = 'default', className = '', onClick, active = false }) {
  const variants = {
    default: `${active ? 'bg-primary-100 text-primary-700 border-primary-300' : 'bg-surface-100 text-surface-600 border-surface-200'} border`,
    success: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    warning: 'bg-amber-100 text-amber-700 border border-amber-200',
    info: 'bg-blue-100 text-blue-700 border border-blue-200',
    accent: 'bg-accent-100 text-accent-700 border border-accent-200',
  }

  const Tag = onClick ? 'button' : 'span'

  return (
    <Tag
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </Tag>
  )
}
