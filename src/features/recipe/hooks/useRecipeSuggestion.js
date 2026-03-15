import { useMutation } from '@tanstack/react-query'
import { getRecipeSuggestions } from '@api'
import { fileToBase64, getMediaType } from '@utils/imageHelper'

export function useRecipeSuggestion() {
  const mutation = useMutation({
    mutationFn: async (formData) => {
      let imageBase64 = null
      let imageMediaType = null

      if (formData.imageFile) {
        imageBase64 = await fileToBase64(formData.imageFile)
        imageMediaType = getMediaType(formData.imageFile)
      }

      const searchInput = {
        ingredients: formData.ingredients || '',
        imageBase64,
        imageMediaType,
        servings: formData.servings,
        dietaryPreference: formData.dietaryPreference,
        maxCookTime: formData.maxCookTime,
        difficulty: formData.difficulty,
      }

      return getRecipeSuggestions(searchInput)
    },
  })

  return {
    suggestRecipes: mutation.mutate,
    suggestRecipesAsync: mutation.mutateAsync,
    recipes: mutation.data || [],
    isLoading: mutation.isPending,
    error: mutation.error,
    isError: mutation.isError,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset,
  }
}
