import RecipeHeader from './RecipeHeader'
import RecipeIngredients from './RecipeIngredients'
import RecipeSteps from './RecipeSteps'
import RecipeNutrition from './RecipeNutrition'
import ServingsAdjuster from './ServingsAdjuster'
import RecipeTags from '../RecipeTags/RecipeTags'
import { SaveButton } from '@features/saved'
import { ShareButton } from '@features/share'
import { useRecipeDetail } from '../../hooks/useRecipeDetail'
import { useServingsAdjuster } from '../../hooks/useServingsAdjuster'

export default function RecipeDetail({ recipe }) {
  const {
    checkedIngredients,
    completedSteps,
    toggleIngredient,
    toggleStep,
    progress,
  } = useRecipeDetail(recipe)

  const {
    currentServings,
    originalServings,
    adjustedIngredients,
    increment,
    decrement,
    resetServings,
  } = useServingsAdjuster(recipe)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <RecipeHeader recipe={recipe} />

      {/* Tags */}
      <RecipeTags tags={recipe.tags} />

      {/* Action buttons */}
      <div className="flex items-center gap-3">
        <SaveButton recipe={recipe} showLabel />
        <ShareButton recipe={recipe} />
      </div>

      {/* Servings Adjuster */}
      <ServingsAdjuster
        currentServings={currentServings}
        originalServings={originalServings}
        onIncrement={increment}
        onDecrement={decrement}
        onReset={resetServings}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingredients */}
        <RecipeIngredients
          ingredients={adjustedIngredients}
          checkedIngredients={checkedIngredients}
          onToggle={toggleIngredient}
        />

        {/* Nutrition */}
        <RecipeNutrition nutrition={recipe.nutrition} />
      </div>

      {/* Steps */}
      <RecipeSteps
        steps={recipe.steps}
        completedSteps={completedSteps}
        onToggle={toggleStep}
        progress={progress}
      />
    </div>
  )
}
