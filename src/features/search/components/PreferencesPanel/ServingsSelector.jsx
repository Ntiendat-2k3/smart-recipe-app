import { SERVINGS_MIN, SERVINGS_MAX } from '@constants'

export default function ServingsSelector({ register, watch }) {
  const servings = watch('servings')
  
  return (
    <div>
      <label htmlFor="servings" className="block text-sm font-medium text-surface-700 mb-1.5">
        👥 Số khẩu phần
      </label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          id="servings"
          min={SERVINGS_MIN}
          max={SERVINGS_MAX}
          {...register('servings', { valueAsNumber: true })}
          className="flex-1 h-2 bg-surface-200 rounded-full appearance-none cursor-pointer accent-primary-500"
        />
        <span className="text-lg font-bold text-primary-600 min-w-[3rem] text-center bg-primary-50 rounded-lg py-1">
          {servings}
        </span>
      </div>
    </div>
  )
}
