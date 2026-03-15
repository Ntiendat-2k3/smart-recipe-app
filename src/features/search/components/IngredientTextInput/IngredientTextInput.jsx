import { Textarea } from '@ui'
import { MAX_INGREDIENTS_LENGTH } from '@constants'

export default function IngredientTextInput({ register, error, value }) {
  return (
    <Textarea
      id="ingredients-input"
      label="🥗 Nguyên liệu có sẵn"
      placeholder="Nhập nguyên liệu, cách nhau bằng dấu phẩy hoặc xuống dòng&#10;Ví dụ: thịt gà, cà chua, hành tây, tỏi..."
      maxLength={MAX_INGREDIENTS_LENGTH}
      value={value}
      error={error}
      {...register('ingredients')}
    />
  )
}
