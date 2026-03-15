import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { RecipeDetail } from '@features/recipe'
import { useSavedRecipes } from '@features/saved'
import { Button, Spinner, EmptyState } from '@ui'
import { ROUTES } from '@/router/routes'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { savedRecipes } = useSavedRecipes()
  const [recipe, setRecipe] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Try sessionStorage first (from result page)
    const stored = sessionStorage.getItem('recipe-results')
    if (stored) {
      try {
        const recipes = JSON.parse(stored)
        const found = recipes.find(r => r.id === id)
        if (found) {
          setRecipe(found)
          setIsLoaded(true)
          return
        }
      } catch {}
    }

    // Try saved recipes
    const savedRecipe = savedRecipes.find(r => r.id === id)
    if (savedRecipe) {
      setRecipe(savedRecipe)
    }

    setIsLoaded(true)
  }, [id, savedRecipes])

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!recipe) {
    return (
      <EmptyState
        icon="🔍"
        title="Không tìm thấy công thức"
        description="Công thức bạn tìm không tồn tại hoặc đã hết hạn."
        action={
          <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
            Về trang chủ
          </Button>
        }
      />
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-surface-500 hover:text-primary-600 transition-colors mb-6 group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        <span>Quay lại</span>
      </button>

      <RecipeDetail recipe={recipe} />
    </div>
  )
}
