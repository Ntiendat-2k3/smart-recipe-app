import { useState, useMemo } from 'react'
import { recalculateIngredients } from '@utils/recipeCalculator'
import { SERVINGS_MIN, SERVINGS_MAX } from '@constants'

export function useServingsAdjuster(recipe) {
  const originalServings = recipe?.servings ?? 2
  const [currentServings, setCurrentServings] = useState(originalServings)

  const adjustedIngredients = useMemo(() => {
    if (!recipe?.ingredients) return []
    return recalculateIngredients(recipe.ingredients, originalServings, currentServings)
  }, [recipe?.ingredients, originalServings, currentServings])

  const increment = () => {
    setCurrentServings(prev => Math.min(prev + 1, SERVINGS_MAX))
  }

  const decrement = () => {
    setCurrentServings(prev => Math.max(prev - 1, SERVINGS_MIN))
  }

  const resetServings = () => {
    setCurrentServings(originalServings)
  }

  return {
    currentServings,
    originalServings,
    adjustedIngredients,
    increment,
    decrement,
    resetServings,
  }
}
