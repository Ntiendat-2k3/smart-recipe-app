export default function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizes[size]} relative`}>
        <div className={`${sizes[size]} rounded-full border-[3px] border-surface-200`} />
        <div className={`${sizes[size]} rounded-full border-[3px] border-transparent border-t-primary-500 animate-spin absolute inset-0`} />
      </div>
    </div>
  )
}
