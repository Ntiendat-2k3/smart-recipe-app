import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from '@constants'

/**
 * Convert a File to base64 string
 * @param {File} file
 * @returns {Promise<string>}
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      // Returns full data URI, extract only base64 portion
      const base64 = reader.result.split(',')[1]
      resolve(base64)
    }
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh.'))
    reader.readAsDataURL(file)
  })
}

/**
 * Validate an image file
 * @param {File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'Chưa chọn file.' }
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, error: 'Chỉ chấp nhận file JPG, PNG hoặc WebP.' }
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return { valid: false, error: 'Dung lượng ảnh tối đa là 5MB.' }
  }

  return { valid: true }
}

/**
 * Get the media type for Claude API from a File
 * @param {File} file
 * @returns {string}
 */
export function getMediaType(file) {
  return file.type
}

/**
 * Create an object URL for preview
 * @param {File} file
 * @returns {string}
 */
export function createPreviewURL(file) {
  return URL.createObjectURL(file)
}

/**
 * Revoke an object URL to free memory
 * @param {string} url
 */
export function revokePreviewURL(url) {
  if (url) URL.revokeObjectURL(url)
}
