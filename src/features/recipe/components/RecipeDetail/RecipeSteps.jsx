export default function RecipeSteps({ steps, completedSteps, onToggle, progress }) {
  return (
    <div className="bg-white dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-surface-800 flex items-center gap-2">
          <span>👨‍🍳</span> Các bước thực hiện
        </h2>
        <span className="text-xs text-surface-400">
          {Object.values(completedSteps).filter(Boolean).length}/{steps.length} bước
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-surface-100 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="space-y-4">
        {steps.map(step => {
          const isCompleted = completedSteps[step.id]
          return (
            <li
              key={step.id}
              className={`flex gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 ${isCompleted ? 'bg-primary-50/60' : 'hover:bg-surface-50'}`}
              onClick={() => onToggle(step.id)}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                isCompleted
                  ? 'bg-primary-500 text-white'
                  : 'bg-surface-100 text-surface-500'
              }`}>
                {isCompleted ? '✓' : step.order}
              </div>
              <p className={`text-sm leading-relaxed pt-1 transition-all ${isCompleted ? 'text-surface-400 line-through' : 'text-surface-700'}`}>
                {step.description}
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
