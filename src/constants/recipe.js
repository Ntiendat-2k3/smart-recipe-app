// Recipe-related constants

export const DIFFICULTY_OPTIONS = [
  { value: 'any', label: 'Tất cả' },
  { value: 'easy', label: 'Dễ' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'hard', label: 'Khó' },
]

export const DIETARY_OPTIONS = [
  { value: 'none', label: 'Bình thường' },
  { value: 'vegetarian', label: 'Chay' },
  { value: 'vegan', label: 'Thuần chay' },
]

export const COOK_TIME_OPTIONS = [
  { value: 15, label: 'Dưới 15 phút' },
  { value: 30, label: 'Dưới 30 phút' },
  { value: 60, label: 'Dưới 60 phút' },
  { value: 999, label: 'Không giới hạn' },
]

export const SERVINGS_MIN = 1
export const SERVINGS_MAX = 10
export const SERVINGS_DEFAULT = 2

export const TAG_LIST = [
  'Healthy',
  'Quick',
  'Vegetarian',
  'Vegan',
  'Easy',
  'High Protein',
  'Low Carb',
  'Comfort Food',
  'Asian',
  'Western',
]

export const MAX_INGREDIENTS_LENGTH = 500
export const MIN_INGREDIENTS_LENGTH = 3

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB
