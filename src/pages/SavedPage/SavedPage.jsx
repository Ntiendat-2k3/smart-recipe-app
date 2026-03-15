import { SavedRecipeList } from '@features/saved'

export default function SavedPage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-800">Công thức đã lưu</h1>
        <p className="text-surface-500 mt-1">Những công thức yêu thích của bạn</p>
      </div>
      <SavedRecipeList />
    </div>
  )
}
