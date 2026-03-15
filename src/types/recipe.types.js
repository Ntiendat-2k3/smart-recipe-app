/**
 * @typedef {Object} Ingredient
 * @property {string} id
 * @property {string} name
 * @property {string} amount - e.g. "200g", "2 quả"
 * @property {boolean} [checked] - checkbox state
 */

/**
 * @typedef {Object} Step
 * @property {string} id
 * @property {number} order
 * @property {string} description
 * @property {boolean} [completed]
 */

/**
 * @typedef {Object} Nutrition
 * @property {number} calories
 * @property {string} protein - e.g. "25g"
 * @property {string} carbs - e.g. "30g"
 * @property {string} fat - e.g. "10g"
 */

/**
 * @typedef {Object} Recipe
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} cookTime - e.g. "30 phút"
 * @property {number} servings
 * @property {'Dễ'|'Trung bình'|'Khó'} difficulty
 * @property {string[]} tags
 * @property {Ingredient[]} ingredients
 * @property {Step[]} steps
 * @property {Nutrition} nutrition
 * @property {number} [savedAt] - timestamp when saved
 */

export {}
