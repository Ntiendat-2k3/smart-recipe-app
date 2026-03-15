import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { searchSchema } from '../schemas/searchSchema'
import { SERVINGS_DEFAULT } from '@constants'

export function useSearchForm() {
  const form = useForm({
    resolver: yupResolver(searchSchema),
    defaultValues: {
      ingredients: '',
      imageFile: null,
      servings: SERVINGS_DEFAULT,
      dietaryPreference: 'none',
      maxCookTime: 999,
      difficulty: 'any',
      recipeCount: 3,
    },
    mode: 'onSubmit',
  })

  const resetForm = () => {
    form.reset()
  }

  const fillFromHistory = (ingredients) => {
    form.setValue('ingredients', ingredients, { shouldValidate: true })
  }

  return {
    ...form,
    resetForm,
    fillFromHistory,
  }
}
