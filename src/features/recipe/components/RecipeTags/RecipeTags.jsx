import { Badge } from '@ui'

export default function RecipeTags({ tags = [], className = '' }) {
  if (!tags.length) return null

  const tagEmoji = {
    'Healthy': '🥗',
    'Quick': '⚡',
    'Vegetarian': '🥬',
    'Vegan': '🌱',
    'Easy': '👌',
    'High Protein': '💪',
    'Low Carb': '🥑',
    'Comfort Food': '🍲',
    'Asian': '🥢',
    'Western': '🍝',
  }

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map(tag => (
        <Badge key={tag} variant="default">
          {tagEmoji[tag] && <span className="mr-1">{tagEmoji[tag]}</span>}
          {tag}
        </Badge>
      ))}
    </div>
  )
}
