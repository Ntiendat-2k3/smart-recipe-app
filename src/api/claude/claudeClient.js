import { API_BASE_URL, MAX_TOKENS, MODEL_NAME } from '@constants'

/**
 * Create the request body for OpenRouter API
 * @param {string} prompt
 * @param {string} [imageBase64]
 * @param {string} [mediaType]
 * @returns {Object}
 */
export function createRequestBody(prompt, imageBase64, mediaType) {
  const content = []

  if (imageBase64 && mediaType) {
    content.push({
      type: 'image_url',
      image_url: {
        url: `data:${mediaType};base64,${imageBase64}`
      }
    })
  }

  content.push({
    type: 'text',
    text: prompt
  })

  return {
    model: MODEL_NAME,
    messages: [
      {
        role: 'user',
        content: content
      }
    ],
    max_tokens: MAX_TOKENS,
    temperature: 0.7,
  }
}

/**
 * Send a request to OpenRouter API
 * @param {Object} body - request body
 * @returns {Promise<Object>}
 */
export async function sendRequest(body) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('API key chưa được cấu hình. Hãy thêm VITE_OPENROUTER_API_KEY vào file .env')
  }

  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': window.location.origin, // Optional, for OpenRouter rankings
      'X-Title': 'Smart Recipe App', // Optional, for OpenRouter rankings
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    const message = error.error?.message || `API lỗi: ${response.status}`
    if (response.status === 429 || message.toLowerCase().includes('quota')) {
      throw new Error('quota_exceeded')
    }
    throw new Error(message)
  }

  return response.json()
}
