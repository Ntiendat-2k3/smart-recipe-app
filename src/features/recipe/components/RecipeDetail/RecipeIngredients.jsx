export default function RecipeIngredients({ ingredients, checkedIngredients, onToggle }) {
  return (
    <div className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800 p-6">
      <h2 className="text-lg font-semibold text-surface-800 mb-4 flex items-center gap-2">
        <span>🛒</span> Nguyên liệu
      </h2>
      <ul className="space-y-2">
        {ingredients.map(ingredient => {
          const isChecked = checkedIngredients[ingredient.id]
          return (
            <li key={ingredient.id}>
              <label className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all duration-200 ${isChecked ? 'bg-primary-50' : 'hover:bg-surface-50'}`}>
                <input
                  type="checkbox"
                  checked={isChecked || false}
                  onChange={() => onToggle(ingredient.id)}
                  className="w-5 h-5 rounded-md border-2 border-surface-300 text-primary-500 focus:ring-primary-400 cursor-pointer"
                />
                <span className={`flex-1 text-sm transition-all ${isChecked ? 'line-through text-surface-400' : 'text-surface-700'}`}>
                  {ingredient.name}
                </span>
                <span className={`text-sm font-medium ${isChecked ? 'text-surface-300' : 'text-primary-600'}`}>
                  {ingredient.amount}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
