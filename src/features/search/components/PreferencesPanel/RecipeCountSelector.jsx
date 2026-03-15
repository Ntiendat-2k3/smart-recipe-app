export default function RecipeCountSelector({ register }) {
  const options = [
    { value: 1, label: '1 món (Nhanh gọn)' },
    { value: 2, label: '2 món (Bữa ăn nhỏ)' },
    { value: 3, label: '3 món (Bữa gia đình)' },
    { value: 4, label: '4 món (Đãi tiệc)' },
    { value: 5, label: '5 món (Mâm cỗ)' },
  ]

  return (
    <div>
      <label htmlFor="recipeCount" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
        🍲 Số lượng món
      </label>
      <select
        id="recipeCount"
        {...register('recipeCount', { valueAsNumber: true })}
        className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-800 border-2 border-surface-200 dark:border-surface-700 rounded-xl text-surface-800 dark:text-surface-50 transition-all duration-300 hover:border-surface-300 dark:hover:border-surface-600 focus:border-primary-400 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-100 dark:focus:ring-primary-900/30 focus:outline-none appearance-none cursor-pointer"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
