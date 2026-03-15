import { useNavigate } from 'react-router-dom'
import { Card, Button } from '@ui'
import { SaveButton } from '@features/saved'
import { getRecipeDetailPath } from '@/router/routes'
import RecipeTags from '../RecipeTags/RecipeTags'

export default function MenuResultCard({ recipes, query }) {
  const navigate = useNavigate()

  const difficultyColors = {
    'Dễ': 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Trung bình': 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400',
    'Khó': 'text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400',
  }

  // Calculate total cook time (rough estimate by extracting numbers from strictly formatted strings like "30 phút", but let's just show standard info per dish to be safe)

  if (!recipes || recipes.length === 0) return null

  return (
    <Card className="animate-fade-in w-full overflow-hidden">
      {/* Menu Header */}
      <div className="bg-gradient-to-r from-primary-400 via-primary-500 to-accent-400 p-8 sm:p-10 text-white text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <span className="text-5xl mb-4 block animate-bounce-in relative z-10">📜</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 relative z-10">
          Thực Đơn Của Mèo Đầu Bếp
        </h2>
        <p className="text-primary-50 text-lg max-w-xl mx-auto relative z-10">
          Dựa trên nguyên liệu: {query || "Của bạn"}
        </p>
      </div>

      {/* Menu List */}
      <div className="p-4 sm:p-8 space-y-4 bg-surface-50 dark:bg-surface-800/50">
        {recipes.map((recipe, index) => (
          <div 
            key={recipe.id}
            className="group relative bg-white dark:bg-surface-900 rounded-3xl border border-surface-200 dark:border-surface-700 p-4 sm:p-6 shadow-sm hover:shadow-glass hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            onClick={() => navigate(getRecipeDetailPath(recipe.id))}
          >
            {/* Dish Icon/Number */}
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/20 text-primary-500 flex items-center justify-center text-2xl font-bold border-2 border-primary-100 dark:border-primary-800/50">
              {index + 1}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-xl font-bold text-surface-800 dark:text-surface-50 group-hover:text-primary-500 transition-colors">
                  {recipe.name}
                </h3>
                <div onClick={(e) => e.stopPropagation()}>
                  <SaveButton recipe={recipe} />
                </div>
              </div>
              
              <p className="text-surface-500 dark:text-surface-400 text-sm mb-3 line-clamp-2">
                {recipe.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-surface-500 dark:text-surface-400 mb-3">
                <span className="flex items-center gap-1.5">
                  <span className="text-base">⏱️</span> {recipe.cookTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-base">👥</span> {recipe.servings} phần
                </span>
                <span className={`px-2.5 py-1 rounded-full font-medium ${difficultyColors[recipe.difficulty] || ''}`}>
                  {recipe.difficulty}
                </span>
              </div>

              {/* Tags */}
              <RecipeTags tags={recipe.tags} />
            </div>

            {/* Next arrow indicator (Mobile hidden, PC hover) */}
            <div className="hidden sm:flex items-center text-surface-300 dark:text-surface-600 group-hover:text-primary-400 transition-colors pl-2">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      
      {/* Menu Footer */}
      <div className="bg-white dark:bg-surface-900 p-4 sm:p-6 border-t border-surface-100 dark:border-surface-800 flex justify-center">
         <div className="text-surface-400 dark:text-surface-500 text-sm flex items-center gap-2">
            <span>🐾</span> Chúc bạn có một bữa ăn ngon miệng meo meo~
         </div>
      </div>
    </Card>
  )
}
