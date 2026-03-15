import SearchHistoryItem from './SearchHistoryItem'

export default function SearchHistory({ history, onSelect, onRemove, onClear }) {
  if (!history || history.length === 0) return null

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-surface-600 flex items-center gap-2">
          <span>📋</span> Tìm kiếm gần đây
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-surface-400 hover:text-red-500 transition-colors"
        >
          Xóa tất cả
        </button>
      </div>
      <div className="bg-white dark:bg-surface-900 rounded-3xl border border-surface-100 dark:border-surface-800 divide-y divide-surface-50 dark:divide-surface-800 overflow-hidden">
        {history.map(item => (
          <SearchHistoryItem
            key={item.id}
            item={item}
            onClick={onSelect}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  )
}
