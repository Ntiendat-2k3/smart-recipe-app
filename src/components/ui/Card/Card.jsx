export default function Card({ children, className = '', hover = true, onClick, ...props }) {
  return (
    <div
      className={`bg-white dark:bg-surface-900 rounded-[2rem] border border-surface-100 dark:border-surface-800 shadow-glass overflow-hidden transition-all duration-300 ${hover ? 'hover:shadow-glass-lg hover:-translate-y-1' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 pt-6 pb-2 ${className}`}>
      {children}
    </div>
  )
}

Card.Body = function CardBody({ children, className = '' }) {
  return (
    <div className={`px-6 py-3 ${className}`}>
      {children}
    </div>
  )
}

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 pt-2 pb-6 border-t border-surface-100 ${className}`}>
      {children}
    </div>
  )
}
