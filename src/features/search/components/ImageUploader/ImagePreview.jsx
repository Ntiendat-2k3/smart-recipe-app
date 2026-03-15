export default function ImagePreview({ src, fileName, onRemove }) {
  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 mb-1.5">
        📷 Ảnh đã chọn
      </label>
      <div className="relative group rounded-2xl overflow-hidden border-2 border-surface-200">
        <img
          src={src}
          alt={`Preview: ${fileName}`}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <button
            type="button"
            onClick={onRemove}
            className="opacity-0 group-hover:opacity-100 bg-white/90 dark:bg-surface-900/90 backdrop-blur-sm text-red-500 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-red-500 hover:text-white"
            aria-label="Xóa ảnh"
          >
            ✕ Xóa ảnh
          </button>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
          {fileName}
        </div>
      </div>
    </div>
  )
}
