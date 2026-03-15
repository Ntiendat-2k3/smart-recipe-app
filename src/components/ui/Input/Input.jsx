import { forwardRef } from 'react'

const Input = forwardRef(({ label, error, id, className = '', icon, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-surface-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={`w-full px-4 py-2.5 ${icon ? 'pl-10' : ''} bg-white dark:bg-surface-900 border-2 border-surface-200 dark:border-surface-700 rounded-xl text-surface-800 dark:text-surface-50 placeholder-surface-400 dark:placeholder-surface-500 transition-all duration-300 hover:border-surface-300 dark:hover:border-surface-600 focus:border-primary-400 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-100 dark:focus:ring-primary-900/30 focus:outline-none ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500 animate-slide-down">{error}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
