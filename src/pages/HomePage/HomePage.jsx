import { useNavigate } from 'react-router-dom'
import { SearchForm, useSearchForm, SearchHistory, useSearchHistory } from '@features/search'
import { useRecipeSuggestion } from '@features/recipe'
import { useToast } from '@hooks/useToast'
import { ROUTES } from '@/router/routes'
import { CookingCatLoader } from '@ui'
import { fileToBase64, getMediaType } from '@utils/imageHelper'

export default function HomePage() {
  const navigate = useNavigate()
  const form = useSearchForm()
  const { suggestRecipesAsync, isLoading } = useRecipeSuggestion()
  const { history, addSearch, removeSearch, clearHistory } = useSearchHistory()
  const { showToast } = useToast()

  const handleSubmit = async (formData) => {
    try {
      let imageBase64 = null
      let imageMediaType = null

      if (formData.imageFile) {
        imageBase64 = await fileToBase64(formData.imageFile)
        imageMediaType = getMediaType(formData.imageFile)
      }

      // Save to search history
      if (formData.ingredients?.trim()) {
        addSearch(formData.ingredients)
      }

      const recipes = await suggestRecipesAsync({
        ...formData,
        imageBase64,
        imageMediaType,
      })

      // Store recipes in sessionStorage for ResultPage
      sessionStorage.setItem('recipe-results', JSON.stringify(recipes))
      sessionStorage.setItem('search-query', formData.ingredients || 'Ảnh nguyên liệu')

      navigate(ROUTES.RESULT)
    } catch (error) {
      showToast(error.message || 'Đã xảy ra lỗi. Vui lòng thử lại.', 'error')
    }
  }

  const handleHistorySelect = (ingredients) => {
    form.fillFromHistory(ingredients)
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <span className="text-5xl sm:text-7xl mb-4 block animate-bounce-in">🐱‍🍳</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-surface-900 dark:text-surface-50 mb-3">
          Mèo Đầu Bếp đang chờ lệnh!
        </h1>
        <p className="text-surface-500 text-lg max-w-md mx-auto">
          Nhập nguyên liệu vô đây, Boss sẽ suy nghĩ công thức cho bạn meo meo~ 🐾
        </p>
      </div>

      {/* Search Form / Loader */}
      {isLoading ? (
        <div className="bg-white/80 dark:bg-surface-900/80 backdrop-blur-md rounded-[3rem] border border-surface-100 dark:border-surface-800 shadow-glass p-6 sm:p-12 mb-8 flex justify-center">
          <CookingCatLoader />
        </div>
      ) : (
        <div className="bg-white/80 dark:bg-surface-900/80 backdrop-blur-md rounded-[3rem] border border-surface-100 dark:border-surface-800 shadow-glass p-6 sm:p-8 mb-8">
          <SearchForm
            form={form}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>
      )}

      {/* Search History */}
      <SearchHistory
        history={history}
        onSelect={handleHistorySelect}
        onRemove={removeSearch}
        onClear={clearHistory}
      />
    </div>
  )
}
