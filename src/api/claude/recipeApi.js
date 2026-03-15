import { createRequestBody, sendRequest } from "./claudeClient";
import { buildPrompt } from "@utils/promptBuilder";
import { sanitizeInput } from "@utils/validators";
import { MAX_RETRIES } from "@constants";

/**
 * Get recipe suggestions from OpenRouter AI (with mock fallback)
 * @param {import('@/types/search.types').SearchInput} searchInput
 * @returns {Promise<import('@/types/recipe.types').Recipe[]>}
 */
export async function getRecipeSuggestions(searchInput) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY
  const sanitizedInput = {
    ...searchInput,
    ingredients: sanitizeInput(searchInput.ingredients),
  };

  const prompt = buildPrompt(sanitizedInput);
  const body = createRequestBody(
    prompt,
    searchInput.imageBase64,
    searchInput.imageMediaType,
  );

  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await sendRequest(body);

      // OpenRouter response format: choices[0].message.content
      const textContent = response.choices?.[0]?.message?.content

      if (!textContent) {
        throw new Error("Không nhận được phản hồi từ AI.");
      }

      // Extract JSON from response (handle possible markdown code blocks)
      let jsonText = textContent.trim();
      const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonText = jsonMatch[1].trim();
      }

      const parsed = JSON.parse(jsonText);

      if (!parsed.recipes || !Array.isArray(parsed.recipes)) {
        throw new Error("Định dạng phản hồi không hợp lệ.");
      }

      return parsed.recipes;
    } catch (error) {
      lastError = error;
      if (attempt < MAX_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  }

  throw lastError;
}
