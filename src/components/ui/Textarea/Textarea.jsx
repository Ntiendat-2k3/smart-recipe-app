import { forwardRef } from 'react'

const Textarea = forwardRef(({ label, error, id, maxLength, value = '', className = '', ...props }, ref) => {
  const charCount = value?.length || 0

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-surface-700 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        value={value}
        maxLength={maxLength}
        className={`w-full px-4 py-3 bg-white dark:bg-surface-900 border-2 border-surface-200 dark:border-surface-700 rounded-2xl text-surface-800 dark:text-surface-50 placeholder-surface-400 dark:placeholder-surface-500 transition-all duration-300 hover:border-surface-300 dark:hover:border-surface-600 focus:border-primary-400 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-100 dark:focus:ring-primary-900/30 focus:outline-none resize-none min-h-[120px] ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''} ${className}`}
        {...props}
      />
      <div className="flex justify-between items-center mt-1.5">
        {error ? (
          <p className="text-sm text-red-500 animate-slide-down">{error}</p>
        ) : (
          <span />
        )}
        {maxLength && (
          <span className={`text-xs ${charCount > maxLength * 0.9 ? 'text-red-500' : 'text-surface-400'}`}>
            {charCount}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
})

Textarea.displayName = 'Textarea'
export default Textarea
