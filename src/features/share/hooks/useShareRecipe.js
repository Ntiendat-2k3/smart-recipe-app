import { useCallback } from 'react'
import { useToast } from '@hooks/useToast'

export function useShareRecipe() {
  const { showToast } = useToast()

  const shareRecipe = useCallback(async (recipe) => {
    const shareData = {
      title: recipe.name,
      text: `${recipe.name} — ${recipe.description}`,
      url: window.location.href,
    }

    // Try Web Share API first
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        showToast('Đã chia sẻ thành công!', 'success')
        return
      } catch (err) {
        if (err.name === 'AbortError') return
      }
    }

    // Fallback: copy link
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast('Đã copy link vào clipboard!', 'success')
    } catch {
      showToast('Không thể chia sẻ. Hãy copy link thủ công.', 'error')
    }
  }, [showToast])

  return { shareRecipe }
}
