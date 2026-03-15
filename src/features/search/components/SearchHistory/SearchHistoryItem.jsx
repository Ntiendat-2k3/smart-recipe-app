import { formatRelativeTime } from '@utils/formatters'

export default function SearchHistoryItem({ item, onClick, onRemove }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-all duration-200 group cursor-pointer"
      onClick={() => onClick(item.ingredients)}
    >
      <span className="text-surface-300 group-hover:text-primary-400 transition-colors">🕐</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-surface-700 truncate">{item.ingredients}</p>
        <p className="text-xs text-surface-400">{formatRelativeTime(item.searchedAt)}</p>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(item.id) }}
        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-surface-300 hover:text-red-500 hover:bg-red-50 transition-all"
        aria-label="Xóa"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
