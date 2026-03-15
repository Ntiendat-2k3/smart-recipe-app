export default function Skeleton({ width, height, rounded = 'lg', className = '' }) {
  const roundedMap = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full',
  }

  return (
    <div
      className={`bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 bg-[length:200%_100%] animate-shimmer ${roundedMap[rounded]} ${className}`}
      style={{ width, height }}
    />
  )
}
