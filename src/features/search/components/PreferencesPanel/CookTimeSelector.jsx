import { Select } from '@ui'
import { COOK_TIME_OPTIONS } from '@constants'

export default function CookTimeSelector({ register }) {
  return (
    <Select
      id="cookTime"
      label="⏱️ Thời gian nấu"
      options={COOK_TIME_OPTIONS}
      {...register('maxCookTime', { valueAsNumber: true })}
    />
  )
}
