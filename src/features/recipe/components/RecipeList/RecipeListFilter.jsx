import { Badge } from '@ui'

export default function RecipeListFilter({ tags, activeTag, onToggle }) {
  if (!tags || tags.length === 0) return null

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm text-surface-500 mr-1">Lọc:</span>
      <Badge
        onClick={() => onToggle(null)}
        active={!activeTag}
        variant="default"
      >
        Tất cả
      </Badge>
      {tags.map(tag => (
        <Badge
          key={tag}
          onClick={() => onToggle(tag)}
          active={activeTag === tag}
          variant="default"
        >
          {tag}
        </Badge>
      ))}
    </div>
  )
}
