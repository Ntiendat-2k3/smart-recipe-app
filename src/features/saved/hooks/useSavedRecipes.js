import { useLocalStorage } from '@hooks/useLocalStorage'
import { STORAGE_KEYS } from '@constants'
import { useCallback } from 'react'

export function useSavedRecipes() {
  const [savedRecipes, setSavedRecipes] = useLocalStorage(STORAGE_KEYS.SAVED_RECIPES, [])

  const saveRecipe = useCallback((recipe) => {
    setSavedRecipes(prev => {
      if (prev.find(r => r.id === recipe.id)) return prev
      return [...prev, { ...recipe, savedAt: Date.now() }]
    })
  }, [setSavedRecipes])

  const unsaveRecipe = useCallback((recipeId) => {
    setSavedRecipes(prev => prev.filter(r => r.id !== recipeId))
  }, [setSavedRecipes])

  const isRecipeSaved = useCallback((recipeId) => {
    return savedRecipes.some(r => r.id === recipeId)
  }, [savedRecipes])

  const toggleSave = useCallback((recipe) => {
    if (isRecipeSaved(recipe.id)) {
      unsaveRecipe(recipe.id)
    } else {
      saveRecipe(recipe)
    }
  }, [isRecipeSaved, saveRecipe, unsaveRecipe])

  return {
    savedRecipes,
    saveRecipe,
    unsaveRecipe,
    isRecipeSaved,
    toggleSave,
  }
}
