import ServingsSelector from './ServingsSelector'
import DietarySelector from './DietarySelector'
import CookTimeSelector from './CookTimeSelector'
import DifficultySelector from './DifficultySelector'
import RecipeCountSelector from './RecipeCountSelector'

export default function PreferencesPanel({ register, watch }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-surface-600 mb-3 flex items-center gap-2">
        <span>⚙️</span> Tuỳ chỉnh
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ServingsSelector register={register} watch={watch} />
        <DietarySelector register={register} />
        <CookTimeSelector register={register} />
        <DifficultySelector register={register} />
        <div className="sm:col-span-2">
          <RecipeCountSelector register={register} />
        </div>
      </div>
    </div>
  )
}
