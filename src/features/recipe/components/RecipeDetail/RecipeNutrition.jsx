export default function RecipeNutrition({ nutrition }) {
  if (!nutrition) return null

  const items = [
    { label: 'Calories', value: nutrition.calories, unit: 'kcal', icon: '🔥', color: 'from-red-400 to-orange-400' },
    { label: 'Protein', value: nutrition.protein, icon: '💪', color: 'from-blue-400 to-blue-500' },
    { label: 'Carbs', value: nutrition.carbs, icon: '🌾', color: 'from-amber-400 to-yellow-400' },
    { label: 'Fat', value: nutrition.fat, icon: '🥑', color: 'from-green-400 to-emerald-400' },
  ]

  return (
    <div className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800 p-6">
      <h2 className="text-lg font-semibold text-surface-800 mb-4 flex items-center gap-2">
        <span>📊</span> Thông tin dinh dưỡng
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map(item => (
          <div key={item.label} className="text-center p-4 rounded-xl bg-surface-50 hover:scale-105 transition-transform">
            <span className="text-2xl mb-2 block">{item.icon}</span>
            <p className={`text-xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
              {item.unit ? `${item.value}` : item.value}
            </p>
            {item.unit && <p className="text-xs text-surface-400">{item.unit}</p>}
            <p className="text-xs text-surface-500 mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
