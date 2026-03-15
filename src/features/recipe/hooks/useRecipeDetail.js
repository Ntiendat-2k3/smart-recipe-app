import { useState, useCallback } from 'react'

export function useRecipeDetail(recipe) {
  const [checkedIngredients, setCheckedIngredients] = useState({})
  const [completedSteps, setCompletedSteps] = useState({})

  const toggleIngredient = useCallback((ingredientId) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [ingredientId]: !prev[ingredientId],
    }))
  }, [])

  const toggleStep = useCallback((stepId) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId],
    }))
  }, [])

  const allIngredientsChecked = recipe?.ingredients?.every(i => checkedIngredients[i.id]) ?? false
  const completedStepCount = Object.values(completedSteps).filter(Boolean).length
  const totalSteps = recipe?.steps?.length ?? 0
  const progress = totalSteps > 0 ? (completedStepCount / totalSteps) * 100 : 0

  return {
    checkedIngredients,
    completedSteps,
    toggleIngredient,
    toggleStep,
    allIngredientsChecked,
    completedStepCount,
    totalSteps,
    progress,
  }
}
