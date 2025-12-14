import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { DayHeader, PlaylistSection, TaskCard } from '../components/sleep'
import { getDayContent } from '../data/challenge-content'
import type { PlaylistItem } from '../types'

export function DayDetail() {
  const { dayNumber } = useParams<{ dayNumber: string }>()
  const day = getDayContent(Number(dayNumber))
  const [taskCompleted, setTaskCompleted] = useState(false)

  if (!day) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="text-center">
          <p className="text-lavender-300 mb-4">day not found</p>
          <Link to="/" className="text-amber-400 hover:text-amber-300">
            return home
          </Link>
        </div>
      </div>
    )
  }

  const handleItemClick = (item: PlaylistItem) => {
    console.log('Play:', item.title)
    // TODO: Open media player
  }

  const handleTaskToggle = () => {
    setTaskCompleted(!taskCompleted)
  }

  // Determine time of day for which playlist to highlight
  const hour = new Date().getHours()
  const isMorning = hour >= 5 && hour < 17

  return (
    <div className="min-h-screen pb-safe-bottom">
      {/* Main content */}
      <main className="p-5 max-w-lg mx-auto">
        <DayHeader
          dayNumber={day.dayNumber}
          title={day.title}
          subtitle={day.subtitle}
          backgroundGif={day.backgroundGif}
        />

        {/* Morning playlist - prominent if morning */}
        <PlaylistSection
          title={isMorning ? 'morning' : 'morning (completed)'}
          items={day.morningPlaylist}
          onItemClick={handleItemClick}
        />

        {/* Daily task */}
        <section className="mb-8">
          <h2 className="text-sm text-lavender-400 uppercase tracking-wider mb-4">
            practice
          </h2>
          <TaskCard
            task={{ ...day.task, completed: taskCompleted }}
            onToggle={handleTaskToggle}
          />
        </section>

        {/* Evening playlist - prominent if evening */}
        <PlaylistSection
          title={!isMorning ? 'evening' : 'tonight'}
          items={day.eveningPlaylist}
          onItemClick={handleItemClick}
        />

        {/* Navigation */}
        <nav className="flex justify-between items-center pt-8 border-t border-twilight-700">
          {day.dayNumber > 1 ? (
            <Link
              to={`/day/${day.dayNumber - 1}`}
              className="text-lavender-400 hover:text-cream-100 transition-colors"
            >
              previous day
            </Link>
          ) : (
            <span />
          )}

          <Link
            to="/"
            className="text-amber-400 hover:text-amber-300 transition-colors"
          >
            all days
          </Link>

          {day.dayNumber < 30 && (
            <Link
              to={`/day/${day.dayNumber + 1}`}
              className="text-lavender-400 hover:text-cream-100 transition-colors"
            >
              next day
            </Link>
          )}
        </nav>
      </main>
    </div>
  )
}
