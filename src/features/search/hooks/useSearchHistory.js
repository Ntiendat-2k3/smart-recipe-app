import { useLocalStorage } from '@hooks/useLocalStorage'
import { STORAGE_KEYS, MAX_SEARCH_HISTORY } from '@constants'
import { v4 as uuidv4 } from 'uuid'

export function useSearchHistory() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.SEARCH_HISTORY, [])

  const addSearch = (ingredients) => {
    if (!ingredients?.trim()) return

    const newEntry = {
      id: uuidv4(),
      ingredients: ingredients.trim(),
      searchedAt: Date.now(),
    }

    setHistory(prev => {
      // Remove duplicate if exists
      const filtered = prev.filter(h => h.ingredients.toLowerCase() !== ingredients.trim().toLowerCase())
      // Add new entry at beginning, limit to MAX_SEARCH_HISTORY
      return [newEntry, ...filtered].slice(0, MAX_SEARCH_HISTORY)
    })
  }

  const removeSearch = (id) => {
    setHistory(prev => prev.filter(h => h.id !== id))
  }

  const clearHistory = () => {
    setHistory([])
  }

  return {
    history,
    addSearch,
    removeSearch,
    clearHistory,
  }
}
