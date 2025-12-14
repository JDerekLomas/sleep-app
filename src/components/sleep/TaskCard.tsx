import { MoodCard, CardTitle, CardSubtitle } from '../ui'
import type { DailyTask } from '../../types'

interface TaskCardProps {
  task: DailyTask
  onToggle?: () => void
}

export function TaskCard({ task, onToggle }: TaskCardProps) {
  return (
    <MoodCard
      backgroundImage={task.backgroundImage}
      onClick={onToggle}
      aspectRatio="wide"
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <div
          className={`
            w-6 h-6 rounded-full border-2 flex-shrink-0 mt-1
            transition-all duration-300
            ${task.completed
              ? 'bg-amber-500 border-amber-500'
              : 'border-cream-100/50 hover:border-cream-100'
            }
          `}
        >
          {task.completed && (
            <svg
              className="w-full h-full text-twilight-900 p-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        <div className="flex-1">
          <span className="text-xs text-amber-400 uppercase tracking-wider block mb-1">
            {task.title}
          </span>
          <CardTitle>{task.description}</CardTitle>
          {task.why && (
            <CardSubtitle>{task.why}</CardSubtitle>
          )}
        </div>
      </div>
    </MoodCard>
  )
}
