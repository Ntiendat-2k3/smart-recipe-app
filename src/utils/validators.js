import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from '@constants'

/**
 * Validate file by MIME type (not just extension)
 * @param {File} file
 * @returns {boolean}
 */
export function isValidImageType(file) {
  return ALLOWED_IMAGE_TYPES.includes(file.type)
}

/**
 * Validate file size
 * @param {File} file
 * @returns {boolean}
 */
export function isValidFileSize(file) {
  return file.size <= MAX_IMAGE_SIZE
}

/**
 * Sanitize text input before sending to prompt
 * Removes potential injection patterns
 * @param {string} text
 * @returns {string}
 */
export function sanitizeInput(text) {
  if (!text) return ''
  return text
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[{}]/g, '')    // Remove curly braces
    .trim()
}
