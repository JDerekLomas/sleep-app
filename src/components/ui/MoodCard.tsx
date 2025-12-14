import type { ReactNode } from 'react'

interface MoodCardProps {
  backgroundImage?: string
  backgroundGif?: string
  onClick?: () => void
  children: ReactNode
  className?: string
  aspectRatio?: 'video' | 'square' | 'wide'
}

export function MoodCard({
  backgroundImage,
  backgroundGif,
  onClick,
  children,
  className = '',
  aspectRatio = 'video'
}: MoodCardProps) {
  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    wide: 'aspect-[2/1]'
  }

  const hasBackground = backgroundGif || backgroundImage

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl w-full
        ${aspectClasses[aspectRatio]}
        ${onClick ? 'cursor-pointer active:scale-[0.98] transition-transform duration-150' : 'cursor-default'}
        ${className}
      `}
    >
      {/* GIF background layer (animated) */}
      {backgroundGif && (
        <img
          src={backgroundGif}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Image background layer (fallback if no GIF) */}
      {!backgroundGif && backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Fallback gradient if no media */}
      {!hasBackground && (
        <div className="absolute inset-0 bg-gradient-to-br from-twilight-700 to-twilight-800" />
      )}

      {/* Scrim layer - gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content layer */}
      <div className="relative h-full flex flex-col justify-end p-5 text-left">
        {children}
      </div>
    </button>
  )
}

// Sub-components for consistent card content
interface CardTitleProps {
  children: ReactNode
}

export function CardTitle({ children }: CardTitleProps) {
  return (
    <h3 className="text-xl font-light text-cream-100 lowercase tracking-wide">
      {children}
    </h3>
  )
}

interface CardSubtitleProps {
  children: ReactNode
}

export function CardSubtitle({ children }: CardSubtitleProps) {
  return (
    <p className="text-sm text-lavender-300 mt-1 lowercase">
      {children}
    </p>
  )
}

interface CardMetaProps {
  children: ReactNode
}

export function CardMeta({ children }: CardMetaProps) {
  return (
    <span className="text-xs text-amber-400 uppercase tracking-wider mt-2 block">
      {children}
    </span>
  )
}
