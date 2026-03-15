import { RecipeCard } from '@features/recipe'
import { EmptyState, Button } from '@ui'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/router/routes'
import { useSavedRecipes } from '../../hooks/useSavedRecipes'

export default function SavedRecipeList() {
  const { savedRecipes } = useSavedRecipes()
  const navigate = useNavigate()

  if (!savedRecipes.length) {
    return (
      <EmptyState
        icon="💾"
        title="Chưa có công thức nào được lưu"
        description="Tìm kiếm và lưu những công thức yêu thích để xem lại sau nhé!"
        action={
          <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
            Tìm công thức ngay
          </Button>
        }
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {savedRecipes.map((recipe, index) => (
        <RecipeCard key={recipe.id} recipe={recipe} index={index} />
      ))}
    </div>
  )
}
