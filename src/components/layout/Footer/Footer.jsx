export default function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-100 dark:border-surface-800 bg-white/60 dark:bg-surface-900/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-surface-400 text-sm">
            <span>🍳</span>
            <span>Smart Recipe App</span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <p className="text-xs text-surface-400">
            Powered by OpenRouter — NTiendat
          </p>
        </div>
      </div>
    </footer>
  )
}
