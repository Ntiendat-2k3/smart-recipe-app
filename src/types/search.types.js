/**
 * @typedef {Object} SearchInput
 * @property {string} ingredients
 * @property {string} [imageBase64]
 * @property {number} servings - default: 2
 * @property {'none'|'vegetarian'|'vegan'} dietaryPreference
 * @property {15|30|60|999} maxCookTime
 * @property {'easy'|'medium'|'hard'|'any'} difficulty
 */

/**
 * @typedef {Object} SearchHistory
 * @property {string} id
 * @property {string} ingredients
 * @property {number} searchedAt - timestamp
 */

export {}
