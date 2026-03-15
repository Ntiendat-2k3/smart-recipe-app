import RecipeCard from '../RecipeCard/RecipeCard'
import RecipeListFilter from './RecipeListFilter'
import RecipeListSort from './RecipeListSort'
import { EmptyState } from '@ui'

export default function RecipeList({ recipes, filter }) {
  const {
    filteredRecipes,
    activeTag,
    toggleTag,
    sortBy,
    setSortBy,
    availableTags,
  } = filter

  return (
    <div className="space-y-6">
      {/* Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-surface-900 rounded-[2rem] border border-surface-100 dark:border-surface-800 shadow-glass">
        <RecipeListFilter
          tags={availableTags}
          activeTag={activeTag}
          onToggle={toggleTag}
        />
        <RecipeListSort
          sortBy={sortBy}
          onSort={setSortBy}
        />
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe, index) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={index} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="🔍"
          title="Không tìm thấy công thức"
          description="Thử thay đổi bộ lọc hoặc tìm kiếm lại"
        />
      )}
    </div>
  )
}
