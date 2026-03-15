import * as yup from 'yup'
import { MIN_INGREDIENTS_LENGTH, MAX_INGREDIENTS_LENGTH } from '@constants'

export const searchSchema = yup.object({
  ingredients: yup
    .string()
    .trim()
    .min(MIN_INGREDIENTS_LENGTH, `Nhập ít nhất ${MIN_INGREDIENTS_LENGTH} ký tự`)
    .max(MAX_INGREDIENTS_LENGTH, `Tối đa ${MAX_INGREDIENTS_LENGTH} ký tự`)
    .when('imageFile', {
      is: (val) => !val,
      then: (schema) => schema.required('Vui lòng nhập nguyên liệu hoặc upload ảnh'),
      otherwise: (schema) => schema.notRequired(),
    }),
  imageFile: yup.mixed().nullable(),
  servings: yup.number().min(1).max(10).default(2),
  dietaryPreference: yup.string().oneOf(['none', 'vegetarian', 'vegan']).default('none'),
  maxCookTime: yup.number().oneOf([15, 30, 60, 999]).default(999),
  difficulty: yup.string().oneOf(['easy', 'medium', 'hard', 'any']).default('any'),
  recipeCount: yup.number().min(1).max(5).default(3),
})
