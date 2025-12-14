import { useState } from 'react'
import { Button } from '../ui'

interface SleepLogSheetProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (log: SleepLogData) => void
  date: string
}

export interface SleepLogData {
  date: string
  bedTime: string
  wakeTime: string
  quality: number
  notes?: string
}

export function SleepLogSheet({ isOpen, onClose, onSubmit, date }: SleepLogSheetProps) {
  const [bedTime, setBedTime] = useState('23:00')
  const [wakeTime, setWakeTime] = useState('07:00')
  const [quality, setQuality] = useState(3)
  const [notes, setNotes] = useState('')
  const [showNotes, setShowNotes] = useState(false)

  const qualityLabels = ['restless', 'poor', 'fair', 'good', 'great']

  const handleSubmit = () => {
    onSubmit({
      date,
      bedTime,
      wakeTime,
      quality,
      notes: notes || undefined
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 bg-twilight-800 rounded-t-3xl p-6 pb-safe-bottom animate-slide-up">
        {/* Handle */}
        <div className="w-12 h-1 bg-twilight-600 rounded-full mx-auto mb-6" />

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-light text-cream-100 lowercase">
            how was last night?
          </h2>
          <p className="text-sm text-lavender-400 mt-1 lowercase">
            {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>

        {/* Time inputs */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-xs text-lavender-400 uppercase tracking-wider block mb-2">
              went to bed
            </label>
            <input
              type="time"
              value={bedTime}
              onChange={(e) => setBedTime(e.target.value)}
              className="w-full bg-twilight-700 border border-twilight-600 rounded-xl px-3 py-3
                text-lg text-cream-100 text-center
                focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="text-xs text-lavender-400 uppercase tracking-wider block mb-2">
              woke up
            </label>
            <input
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full bg-twilight-700 border border-twilight-600 rounded-xl px-3 py-3
                text-lg text-cream-100 text-center
                focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Quality slider */}
        <div className="mb-6">
          <label className="text-xs text-lavender-400 uppercase tracking-wider block mb-4">
            sleep quality
          </label>
          <div className="flex justify-between gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                onClick={() => setQuality(value)}
                className={`flex-1 py-3 rounded-xl text-sm lowercase transition-all ${
                  quality === value
                    ? 'bg-amber-500 text-twilight-900'
                    : 'bg-twilight-700 text-lavender-300 hover:bg-twilight-600'
                }`}
              >
                {qualityLabels[value - 1]}
              </button>
            ))}
          </div>
        </div>

        {/* Notes toggle */}
        {!showNotes ? (
          <button
            onClick={() => setShowNotes(true)}
            className="text-sm text-lavender-400 hover:text-cream-100 lowercase mb-6 block"
          >
            + add notes
          </button>
        ) : (
          <div className="mb-6">
            <label className="text-xs text-lavender-400 uppercase tracking-wider block mb-2">
              notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="anything you want to remember..."
              rows={2}
              className="w-full bg-twilight-700 border border-twilight-600 rounded-xl px-4 py-3
                text-cream-100 placeholder:text-twilight-500 resize-none
                focus:outline-none focus:border-amber-500"
            />
          </div>
        )}

        {/* Submit */}
        <Button onClick={handleSubmit} className="w-full" size="lg">
          log sleep
        </Button>
      </div>
    </>
  )
}
