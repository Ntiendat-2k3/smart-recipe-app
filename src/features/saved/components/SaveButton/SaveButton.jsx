import { useSavedRecipes } from '../../hooks/useSavedRecipes'

export default function SaveButton({ recipe, showLabel = false }) {
  const { isRecipeSaved, toggleSave } = useSavedRecipes()
  const isSaved = isRecipeSaved(recipe.id)

  return (
    <button
      onClick={(e) => { e.stopPropagation(); toggleSave(recipe) }}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-300 ${
        isSaved
          ? 'bg-red-50 text-red-500 hover:bg-red-100'
          : 'bg-surface-50 text-surface-500 hover:bg-surface-100 hover:text-red-500'
      }`}
      aria-label={isSaved ? 'Bỏ lưu' : 'Lưu'}
    >
      <span className={`text-lg transition-transform duration-300 ${isSaved ? 'scale-110' : 'scale-100'}`}>
        {isSaved ? '❤️' : '🤍'}
      </span>
      {showLabel && (
        <span>{isSaved ? 'Đã lưu' : 'Lưu'}</span>
      )}
    </button>
  )
}
