/**
 * Recalculate ingredient amounts based on new servings
 * @param {import('@/types/recipe.types').Ingredient[]} ingredients
 * @param {number} originalServings
 * @param {number} newServings
 * @returns {import('@/types/recipe.types').Ingredient[]}
 */
export function recalculateIngredients(ingredients, originalServings, newServings) {
  const ratio = newServings / originalServings

  return ingredients.map(ingredient => {
    const newAmount = scaleAmount(ingredient.amount, ratio)
    return { ...ingredient, amount: newAmount }
  })
}

/**
 * Scale a string amount by a ratio
 * e.g. "200g" * 2 = "400g", "2 quả" * 1.5 = "3 quả"
 * @param {string} amount
 * @param {number} ratio
 * @returns {string}
 */
function scaleAmount(amount, ratio) {
  // Match number at beginning (int or float) and the rest as unit
  const match = amount.match(/^([\d.\/]+)\s*(.*)$/)
  if (!match) return amount

  const numStr = match[1]
  const unit = match[2]

  let num
  // Handle fractions like "1/2"
  if (numStr.includes('/')) {
    const [numerator, denominator] = numStr.split('/')
    num = parseFloat(numerator) / parseFloat(denominator)
  } else {
    num = parseFloat(numStr)
  }

  if (isNaN(num)) return amount

  const scaled = num * ratio

  // Format: if result is integer, show as int; otherwise round to 1 decimal
  const formatted = Number.isInteger(scaled)
    ? scaled.toString()
    : scaled.toFixed(1).replace(/\.0$/, '')

  return unit ? `${formatted} ${unit}`.trim() : formatted
}
