import { forwardRef } from 'react'

const Select = forwardRef(({ label, error, id, options = [], className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-surface-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={`w-full px-4 py-2.5 bg-white dark:bg-surface-900 border-2 border-surface-200 dark:border-surface-700 rounded-xl text-surface-800 dark:text-surface-50 transition-all duration-300 hover:border-surface-300 dark:hover:border-surface-600 focus:border-primary-400 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-100 dark:focus:ring-primary-900/30 focus:outline-none appearance-none cursor-pointer ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''} ${className}`}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-surface-400">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500 animate-slide-down">{error}</p>
      )}
    </div>
  )
})

Select.displayName = 'Select'
export default Select
