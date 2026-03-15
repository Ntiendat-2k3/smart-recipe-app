import { useState } from 'react'
import { Button } from '@ui'
import { IngredientTextInput } from '../IngredientTextInput'
import { ImageUploader } from '../ImageUploader'
import { PreferencesPanel } from '../PreferencesPanel'

export default function SearchForm({ form, onSubmit, isLoading }) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = form
  const [imageFile, setImageFile] = useState(null)

  const handleFormSubmit = handleSubmit((data) => {
    onSubmit({ ...data, imageFile })
  })

  const handleImageSelect = (file) => {
    setImageFile(file)
    setValue('imageFile', file)
  }

  const handleImageRemove = () => {
    setImageFile(null)
    setValue('imageFile', null)
  }

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      {/* Ingredient Input */}
      <IngredientTextInput
        register={register}
        error={errors.ingredients?.message}
        value={watch('ingredients')}
      />

      {/* Image Upload */}
      <ImageUploader
        onImageSelect={handleImageSelect}
        onImageRemove={handleImageRemove}
        imageFile={imageFile}
      />

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-surface-100" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white dark:bg-surface-900 px-4 text-sm text-surface-400">Tuỳ chỉnh thêm</span>
        </div>
      </div>

      {/* Preferences */}
      <PreferencesPanel register={register} watch={watch} />

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isLoading}
        disabled={isLoading}
        className="w-full"
        icon={!isLoading && <span>🐾</span>}
      >
        {isLoading ? 'Mèo đang nghĩ...' : 'Tìm công thức meo!'}
      </Button>
    </form>
  )
}
