export default function RecipeHeader({ recipe }) {
  const difficultyColors = {
    'Dễ': 'text-emerald-600 bg-emerald-50 border-emerald-200',
    'Trung bình': 'text-amber-600 bg-amber-50 border-amber-200',
    'Khó': 'text-red-600 bg-red-50 border-red-200',
  }

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold text-surface-900 mb-3">{recipe.name}</h1>
      <p className="text-surface-500 mb-4 leading-relaxed">{recipe.description}</p>
      
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium">
          <span>⏱️</span> {recipe.cookTime}
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-xl text-sm font-medium">
          <span>👥</span> {recipe.servings} phần
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border ${difficultyColors[recipe.difficulty] || ''}`}>
          <span>📊</span> {recipe.difficulty}
        </div>
      </div>
    </div>
  )
}
