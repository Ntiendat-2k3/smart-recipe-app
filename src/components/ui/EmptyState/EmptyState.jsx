export default function EmptyState({ icon, title, description, action, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in ${className}`}>
      {icon && (
        <div className="mb-6 text-surface-300">
          {typeof icon === 'string' ? (
            <span className="text-6xl">{icon}</span>
          ) : (
            icon
          )}
        </div>
      )}
      <h3 className="text-xl font-semibold text-surface-600 mb-2">{title}</h3>
      {description && (
        <p className="text-surface-400 max-w-md mb-6">{description}</p>
      )}
      {action && <div>{action}</div>}
    </div>
  )
}
