import { DIETARY_OPTIONS, DIFFICULTY_OPTIONS, COOK_TIME_OPTIONS } from '@constants'

/**
 * Build the prompt to send to Claude API
 * @param {import('@/types/search.types').SearchInput} searchInput
 * @returns {string}
 */
export function buildPrompt(searchInput) {
  const { ingredients, servings, dietaryPreference, maxCookTime, difficulty, recipeCount = 3 } = searchInput

  const dietaryLabel = DIETARY_OPTIONS.find(o => o.value === dietaryPreference)?.label || 'Bình thường'
  const cookTimeLabel = COOK_TIME_OPTIONS.find(o => o.value === maxCookTime)?.label || 'Không giới hạn'
  const difficultyLabel = DIFFICULTY_OPTIONS.find(o => o.value === difficulty)?.label || 'Tất cả'

  return `Bạn là một đầu bếp chuyên nghiệp. Dựa trên các nguyên liệu và yêu cầu sau, hãy gợi ý đúng ${recipeCount} công thức nấu ăn. Tốt nhất là tạo thành một thực đơn/mâm cơm hoàn chỉnh nếu số lượng >= 2.

**Nguyên liệu có sẵn:**
${ingredients}

**Yêu cầu:**
- Số khẩu phần: ${servings} người
- Chế độ ăn: ${dietaryLabel}
- Thời gian nấu tối đa: ${cookTimeLabel}
- Mức độ khó: ${difficultyLabel}

**Quy tắc trả lời:**
1. Trả về dạng JSON hợp lệ, KHÔNG có text nào khác ngoài JSON
2. Đúng ${recipeCount} công thức
3. Theo schema sau:
{
  "recipes": [
    {
      "id": "uuid-string",
      "name": "Tên món ăn",
      "description": "Mô tả ngắn (1-2 câu)",
      "cookTime": "30 phút",
      "servings": ${servings},
      "difficulty": "Dễ | Trung bình | Khó",
      "tags": ["Healthy", "Quick", ...],
      "ingredients": [
        { "id": "uuid", "name": "Tên nguyên liệu", "amount": "200g" }
      ],
      "steps": [
        { "id": "uuid", "order": 1, "description": "Bước thực hiện" }
      ],
      "nutrition": {
        "calories": 350,
        "protein": "25g",
        "carbs": "30g",
        "fat": "10g"
      }
    }
  ]
}
4. Phải sử dụng chủ yếu các nguyên liệu đã cho
5. Mô tả bước nấu chi tiết, dễ hiểu
6. Đảm bảo tags phù hợp: Healthy, Quick, Vegetarian, Vegan, Easy, High Protein, Low Carb, Comfort Food, Asian, Western`
}
