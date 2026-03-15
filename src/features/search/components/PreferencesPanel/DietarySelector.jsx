import { Select } from '@ui'
import { DIETARY_OPTIONS } from '@constants'

export default function DietarySelector({ register }) {
  return (
    <Select
      id="dietary"
      label="🥬 Chế độ ăn"
      options={DIETARY_OPTIONS}
      {...register('dietaryPreference')}
    />
  )
}
