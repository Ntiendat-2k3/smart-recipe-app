import { useState, useMemo } from 'react'

export function useRecipeFilter(recipes = []) {
  const [activeTag, setActiveTag] = useState(null)
  const [sortBy, setSortBy] = useState('default')

  const filteredRecipes = useMemo(() => {
    let result = [...recipes]

    // Filter by tag
    if (activeTag) {
      result = result.filter(r => r.tags?.includes(activeTag))
    }

    // Sort
    switch (sortBy) {
      case 'time-asc':
        result.sort((a, b) => parseInt(a.cookTime) - parseInt(b.cookTime))
        break
      case 'time-desc':
        result.sort((a, b) => parseInt(b.cookTime) - parseInt(a.cookTime))
        break
      case 'difficulty':
        const diffOrder = { 'Dễ': 1, 'Trung bình': 2, 'Khó': 3 }
        result.sort((a, b) => (diffOrder[a.difficulty] || 2) - (diffOrder[b.difficulty] || 2))
        break
      default:
        break
    }

    return result
  }, [recipes, activeTag, sortBy])

  const availableTags = useMemo(() => {
    const tagSet = new Set()
    recipes.forEach(r => r.tags?.forEach(t => tagSet.add(t)))
    return Array.from(tagSet)
  }, [recipes])

  const toggleTag = (tag) => {
    setActiveTag(prev => prev === tag ? null : tag)
  }

  return {
    filteredRecipes,
    activeTag,
    toggleTag,
    sortBy,
    setSortBy,
    availableTags,
  }
}
