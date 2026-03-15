import { useShareRecipe } from '../../hooks/useShareRecipe'

export default function ShareButton({ recipe }) {
  const { shareRecipe } = useShareRecipe()

  return (
    <button
      onClick={() => shareRecipe(recipe)}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium bg-surface-50 text-surface-500 hover:bg-blue-50 hover:text-blue-500 transition-all duration-300"
      aria-label="Chia sẻ"
    >
      <span>📤</span>
      <span>Chia sẻ</span>
    </button>
  )
}
