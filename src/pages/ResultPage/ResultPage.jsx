import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MenuResultCard, RecipeCardSkeleton } from '@features/recipe'
import { Button, EmptyState } from '@ui'
import { ROUTES } from '@/router/routes'

export default function ResultPage() {
  const navigate = useNavigate()
  const [recipes, setRecipes] = useState([])
  const [query, setQuery] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem('recipe-results')
    const storedQuery = sessionStorage.getItem('search-query')

    if (stored) {
      try {
        setRecipes(JSON.parse(stored))
        setQuery(storedQuery || '')
      } catch {
        navigate(ROUTES.HOME)
      }
    } else {
      navigate(ROUTES.HOME)
    }
    setIsLoaded(true)
  }, [navigate])

  if (!isLoaded) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (!recipes.length) {
    return (
      <EmptyState
        icon="🍽️"
        title="Không có kết quả"
        description="Chưa có công thức nào. Hãy thử tìm kiếm lại!"
        action={
          <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
            Tìm kiếm lại
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-800">Kết quả gợi ý</h1>
          {query && (
            <p className="text-sm text-surface-500 mt-1">
              Nguyên liệu: <span className="font-medium text-primary-600">{query}</span>
            </p>
          )}
        </div>
        <Button
          variant="secondary"
          onClick={() => navigate(ROUTES.HOME)}
          icon={<span>🔄</span>}
        >
          Tìm lại
        </Button>
      </div>

      {/* Menu Result */}
      <MenuResultCard recipes={recipes} query={query} />
    </div>
  )
}
