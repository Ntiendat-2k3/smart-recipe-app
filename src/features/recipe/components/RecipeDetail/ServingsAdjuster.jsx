import { Button } from '@ui'

export default function ServingsAdjuster({ currentServings, originalServings, onIncrement, onDecrement, onReset }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800">
      <span className="text-sm font-medium text-surface-600">👥 Khẩu phần:</span>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="icon"
          onClick={onDecrement}
          disabled={currentServings <= 1}
          aria-label="Giảm khẩu phần"
        >
          −
        </Button>
        <span className="text-xl font-bold text-primary-600 min-w-[2.5rem] text-center">
          {currentServings}
        </span>
        <Button
          variant="secondary"
          size="icon"
          onClick={onIncrement}
          disabled={currentServings >= 10}
          aria-label="Tăng khẩu phần"
        >
          +
        </Button>
      </div>
      {currentServings !== originalServings && (
        <button
          onClick={onReset}
          className="text-xs text-primary-500 hover:text-primary-700 underline ml-2 transition-colors"
        >
          Đặt lại ({originalServings})
        </button>
      )}
    </div>
  )
}
