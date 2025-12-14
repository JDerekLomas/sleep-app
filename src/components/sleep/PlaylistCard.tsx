import { MoodCard, CardTitle, CardSubtitle, CardMeta } from '../ui'
import type { PlaylistItem } from '../../types'
import { formatDuration } from '../../data/challenge-content'

interface PlaylistCardProps {
  item: PlaylistItem
  onClick?: () => void
}

export function PlaylistCard({ item, onClick }: PlaylistCardProps) {
  const typeLabels = {
    video: 'video',
    audio: 'audio',
    interactive: 'interactive'
  }

  return (
    <MoodCard
      backgroundImage={item.backgroundImage}
      backgroundGif={item.backgroundGif}
      onClick={onClick}
      aspectRatio="video"
    >
      <CardMeta>
        {typeLabels[item.type]} / {formatDuration(item.duration)}
      </CardMeta>
      <CardTitle>{item.title}</CardTitle>
      {item.description && (
        <CardSubtitle>{item.description}</CardSubtitle>
      )}
    </MoodCard>
  )
}
