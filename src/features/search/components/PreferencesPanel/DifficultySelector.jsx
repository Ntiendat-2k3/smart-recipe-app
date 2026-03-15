import { Select } from '@ui'
import { DIFFICULTY_OPTIONS } from '@constants'

export default function DifficultySelector({ register }) {
  return (
    <Select
      id="difficulty"
      label="📊 Mức độ khó"
      options={DIFFICULTY_OPTIONS}
      {...register('difficulty')}
    />
  )
}
