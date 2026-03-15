import { useNavigate } from 'react-router-dom'
import { Card, Button } from '@ui'
import RecipeTags from '../RecipeTags/RecipeTags'
import { SaveButton } from '@features/saved'
import { getRecipeDetailPath } from '@/router/routes'

export default function RecipeCard({ recipe, index = 0 }) {
  const navigate = useNavigate()

  const difficultyColors = {
    'Dễ': 'text-emerald-600 bg-emerald-50',
    'Trung bình': 'text-amber-600 bg-amber-50',
    'Khó': 'text-red-600 bg-red-50',
  }

  return (
    <Card
      className="flex flex-col animate-slide-up"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
    >
      {/* Gradient Header */}
      <div className="h-3 bg-gradient-to-r from-primary-400 via-primary-500 to-accent-400" />

      <Card.Header>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-surface-800 leading-tight">{recipe.name}</h3>
          <SaveButton recipe={recipe} />
        </div>
        <p className="text-sm text-surface-500 mt-1.5 line-clamp-2">{recipe.description}</p>
      </Card.Header>

      <Card.Body className="flex-1">
        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-surface-500 mb-3">
          <span className="flex items-center gap-1">
            <span>⏱️</span> {recipe.cookTime}
          </span>
          <span className="flex items-center gap-1">
            <span>👥</span> {recipe.servings} phần
          </span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${difficultyColors[recipe.difficulty] || ''}`}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Tags */}
        <RecipeTags tags={recipe.tags} />
      </Card.Body>

      <Card.Footer className="flex gap-2">
        <Button
          variant="primary"
          size="sm"
          className="flex-1"
          onClick={() => navigate(getRecipeDetailPath(recipe.id))}
        >
          Xem chi tiết
        </Button>
      </Card.Footer>
    </Card>
  )
}
