interface DayHeaderProps {
  dayNumber: number
  title: string
  subtitle: string
  totalDays?: number
  backgroundGif?: string
}

export function DayHeader({
  dayNumber,
  title,
  subtitle,
  totalDays = 30,
  backgroundGif
}: DayHeaderProps) {
  const progress = (dayNumber / totalDays) * 100

  return (
    <header className="relative pb-8">
      {/* Background */}
      {backgroundGif && (
        <div
          className="absolute inset-0 -mx-5 -mt-5 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${backgroundGif})` }}
        />
      )}
      <div className="absolute inset-0 -mx-5 -mt-5 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Content */}
      <div className="relative">
        <h1 className="text-4xl font-light text-cream-100 lowercase tracking-wide">
          {title}
        </h1>
        <p className="text-lg text-lavender-300 mt-1 lowercase">
          {subtitle}
        </p>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-lavender-400 mb-2">
            <span>day {dayNumber}</span>
            <span>{dayNumber} / {totalDays}</span>
          </div>
          <div className="h-1 bg-twilight-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
