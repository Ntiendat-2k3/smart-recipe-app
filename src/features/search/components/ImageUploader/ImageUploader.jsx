import { useRef, useState, useCallback } from 'react'
import { validateImageFile, createPreviewURL, revokePreviewURL } from '@utils/imageHelper'
import ImagePreview from './ImagePreview'

export default function ImageUploader({ onImageSelect, onImageRemove, imageFile }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const [previewURL, setPreviewURL] = useState(null)

  const handleFile = useCallback((file) => {
    setError('')
    const validation = validateImageFile(file)
    if (!validation.valid) {
      setError(validation.error)
      return
    }
    if (previewURL) revokePreviewURL(previewURL)
    const url = createPreviewURL(file)
    setPreviewURL(url)
    onImageSelect(file)
  }, [onImageSelect, previewURL])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => setIsDragging(false), [])

  const handleChange = useCallback((e) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleRemove = useCallback(() => {
    if (previewURL) revokePreviewURL(previewURL)
    setPreviewURL(null)
    setError('')
    if (inputRef.current) inputRef.current.value = ''
    onImageRemove()
  }, [previewURL, onImageRemove])

  if (imageFile && previewURL) {
    return <ImagePreview src={previewURL} fileName={imageFile.name} onRemove={handleRemove} />
  }

  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 mb-1.5">
        📷 Hoặc upload ảnh nguyên liệu
      </label>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-primary-400 bg-primary-50 scale-[1.02]'
            : 'border-surface-200 bg-surface-50/50 hover:border-primary-300 hover:bg-primary-50/50'
        }`}
      >
        <div className="text-4xl mb-3">📸</div>
        <p className="text-sm font-medium text-surface-600 mb-1">
          Kéo thả ảnh vào đây hoặc <span className="text-primary-500">nhấn để chọn</span>
        </p>
        <p className="text-xs text-surface-400">
          JPG, PNG, WebP · Tối đa 5MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          className="hidden"
          aria-label="Upload ảnh nguyên liệu"
        />
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500 animate-slide-down">{error}</p>
      )}
    </div>
  )
}
