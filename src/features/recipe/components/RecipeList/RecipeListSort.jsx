export default function RecipeListSort({ sortBy, onSort }) {
  const options = [
    { value: 'default', label: 'Mặc định' },
    { value: 'time-asc', label: 'Thời gian (tăng)' },
    { value: 'time-desc', label: 'Thời gian (giảm)' },
    { value: 'difficulty', label: 'Độ khó' },
  ]

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-surface-500">Sắp xếp:</span>
      <select
        value={sortBy}
        onChange={(e) => onSort(e.target.value)}
        className="text-sm bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl px-3 py-1.5 text-surface-700 dark:text-surface-300 cursor-pointer hover:border-surface-300 dark:hover:border-surface-600 transition-colors focus:outline-none focus:border-primary-400 dark:focus:border-primary-500"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
