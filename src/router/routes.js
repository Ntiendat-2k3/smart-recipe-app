export const ROUTES = {
  HOME: '/',
  RESULT: '/results',
  DETAIL: '/recipe/:id',
  SAVED: '/saved',
}

/**
 * Generate a detail page URL for a recipe
 * @param {string} id
 * @returns {string}
 */
export function getRecipeDetailPath(id) {
  return `/recipe/${id}`
}
