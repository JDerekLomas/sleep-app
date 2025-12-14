import type { PlaylistItem } from '../../types'
import { PlaylistCard } from './PlaylistCard'

interface PlaylistSectionProps {
  title: string
  items: PlaylistItem[]
  onItemClick?: (item: PlaylistItem) => void
}

export function PlaylistSection({ title, items, onItemClick }: PlaylistSectionProps) {
  if (items.length === 0) return null

  return (
    <section className="mb-8">
      <h2 className="text-sm text-lavender-400 uppercase tracking-wider mb-4">
        {title}
      </h2>
      <div className="space-y-4">
        {items.map(item => (
          <PlaylistCard
            key={item.id}
            item={item}
            onClick={() => onItemClick?.(item)}
          />
        ))}
      </div>
    </section>
  )
}
