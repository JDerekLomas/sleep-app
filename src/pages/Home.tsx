import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MoodCard, CardTitle, CardSubtitle, CardMeta } from '../components/ui'
import { SleepLogSheet, type SleepLogData } from '../components/sleep/SleepLogSheet'
import { challengeContent, getDayContent } from '../data/challenge-content'

export function Home() {
  const navigate = useNavigate()
  const [showSleepLog, setShowSleepLog] = useState(false)
  const [lastSleepLog, setLastSleepLog] = useState<SleepLogData | null>(null)

  // Check if onboarded
  useEffect(() => {
    const onboarded = localStorage.getItem('onboarding_complete')
    if (!onboarded) {
      navigate('/onboarding')
    }
  }, [navigate])

  // Calculate current day based on challenge start
  const getChallengeDay = (): number => {
    const startDate = localStorage.getItem('challenge_start')
    if (!startDate) return 1

    const start = new Date(startDate)
    const now = new Date()
    const diffTime = now.getTime() - start.getTime()
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    return Math.min(Math.max(diffDays + 1, 1), 30)
  }

  const currentDay = getChallengeDay()
  const todayContent = getDayContent(currentDay)

  // Check if should show sleep log (evening, and no log for yesterday)
  useEffect(() => {
    const hour = new Date().getHours()
    const isEvening = hour >= 19 || hour < 4
    const lastLogDate = localStorage.getItem('last_sleep_log_date')
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().split('T')[0]

    if (isEvening && lastLogDate !== yesterdayStr && currentDay > 1) {
      // Small delay so it doesn't pop immediately
      const timer = setTimeout(() => setShowSleepLog(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [currentDay])

  // Load last sleep log
  useEffect(() => {
    const logs = JSON.parse(localStorage.getItem('sleep_logs') || '[]')
    if (logs.length > 0) {
      setLastSleepLog(logs[logs.length - 1])
    }
  }, [])

  const handleSleepLogSubmit = (log: SleepLogData) => {
    const logs = JSON.parse(localStorage.getItem('sleep_logs') || '[]')
    logs.push(log)
    localStorage.setItem('sleep_logs', JSON.stringify(logs))
    localStorage.setItem('last_sleep_log_date', log.date)
    setLastSleepLog(log)
  }

  // Calculate sleep duration from log
  const getSleepDuration = (log: SleepLogData): string => {
    const [bedH, bedM] = log.bedTime.split(':').map(Number)
    const [wakeH, wakeM] = log.wakeTime.split(':').map(Number)

    let bedMinutes = bedH * 60 + bedM
    let wakeMinutes = wakeH * 60 + wakeM

    // Handle overnight sleep
    if (wakeMinutes < bedMinutes) {
      wakeMinutes += 24 * 60
    }

    const totalMinutes = wakeMinutes - bedMinutes
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60

    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
  }

  // Determine time of day for greeting
  const getGreeting = (): string => {
    const hour = new Date().getHours()
    if (hour >= 5 && hour < 12) return 'good morning'
    if (hour >= 12 && hour < 17) return 'good afternoon'
    if (hour >= 17 && hour < 21) return 'good evening'
    return 'welcome back'
  }

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  return (
    <div className="min-h-screen pb-safe-bottom">
      {/* Header */}
      <header className="relative pt-12 pb-6 px-5">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-twilight-700/50 to-transparent" />

        <div className="relative">
          <p className="text-sm text-lavender-400 lowercase">{getGreeting()}</p>
          <h1 className="text-3xl font-light text-cream-100 lowercase tracking-wide mt-1">
            day {currentDay}
          </h1>
        </div>
      </header>

      {/* Main content */}
      <main className="px-5 max-w-lg mx-auto">
        {/* Last night's sleep summary (if logged) */}
        {lastSleepLog && (
          <section className="mb-6">
            <div className="bg-twilight-800/50 rounded-2xl p-4 border border-twilight-700/50">
              <p className="text-xs text-lavender-400 uppercase tracking-wider mb-1">
                last night
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-light text-cream-100">
                  {getSleepDuration(lastSleepLog)}
                </span>
                <span className="text-sm text-lavender-300 lowercase">
                  {['restless', 'poor', 'fair', 'good', 'great'][lastSleepLog.quality - 1]} sleep
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Today's content card */}
        {todayContent && (
          <section className="mb-8">
            <h2 className="text-sm text-amber-400 uppercase tracking-wider mb-4">
              today
            </h2>
            <Link to={`/day/${currentDay}`}>
              <MoodCard
                backgroundGif={todayContent.backgroundGif}
                aspectRatio="video"
              >
                <CardMeta>day {currentDay}</CardMeta>
                <CardTitle>{todayContent.subtitle}</CardTitle>
                <CardSubtitle>{todayContent.theme}</CardSubtitle>
              </MoodCard>
            </Link>
          </section>
        )}

        {/* Quick actions */}
        <section className="mb-8">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowSleepLog(true)}
              className="bg-twilight-800 hover:bg-twilight-700 rounded-2xl p-4 text-left transition-colors"
            >
              <p className="text-xs text-lavender-400 uppercase tracking-wider mb-1">
                log
              </p>
              <p className="text-lg text-cream-100 lowercase">
                last night
              </p>
            </button>
            <Link
              to={`/day/${currentDay}`}
              className="bg-twilight-800 hover:bg-twilight-700 rounded-2xl p-4 text-left transition-colors"
            >
              <p className="text-xs text-lavender-400 uppercase tracking-wider mb-1">
                continue
              </p>
              <p className="text-lg text-cream-100 lowercase">
                playlist
              </p>
            </Link>
          </div>
        </section>

        {/* Journey progress */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm text-lavender-400 uppercase tracking-wider">
              your journey
            </h2>
            <span className="text-xs text-lavender-400">
              {currentDay} / 30
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-twilight-800 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${(currentDay / 30) * 100}%` }}
            />
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map(day => {
              const content = challengeContent.find(d => d.dayNumber === day)
              const isUnlocked = day <= currentDay
              const isCurrent = day === currentDay
              const isCompleted = day < currentDay

              return (
                <Link
                  key={day}
                  to={isUnlocked ? `/day/${day}` : '#'}
                  className={`
                    aspect-square rounded-lg flex items-center justify-center
                    text-sm font-light transition-all duration-200
                    ${isCurrent
                      ? 'bg-amber-500 text-twilight-900'
                      : isCompleted
                        ? 'bg-teal-700/50 text-cream-100'
                        : isUnlocked
                          ? 'bg-twilight-700 text-cream-100 hover:bg-twilight-600'
                          : 'bg-twilight-800/50 text-twilight-600 cursor-not-allowed'
                    }
                  `}
                  title={content?.subtitle}
                >
                  {day}
                </Link>
              )
            })}
          </div>
        </section>

        {/* Week labels */}
        <section className="pb-8">
          <div className="grid grid-cols-4 gap-2 text-xs text-lavender-400 lowercase">
            <div className={`p-2 rounded-lg text-center ${currentDay <= 7 ? 'bg-twilight-700/50' : 'opacity-50'}`}>
              week 1<br /><span className="text-[10px]">foundation</span>
            </div>
            <div className={`p-2 rounded-lg text-center ${currentDay > 7 && currentDay <= 14 ? 'bg-twilight-700/50' : 'opacity-50'}`}>
              week 2<br /><span className="text-[10px]">restriction</span>
            </div>
            <div className={`p-2 rounded-lg text-center ${currentDay > 14 && currentDay <= 21 ? 'bg-twilight-700/50' : 'opacity-50'}`}>
              week 3<br /><span className="text-[10px]">cognitive</span>
            </div>
            <div className={`p-2 rounded-lg text-center ${currentDay > 21 ? 'bg-twilight-700/50' : 'opacity-50'}`}>
              week 4<br /><span className="text-[10px]">maintain</span>
            </div>
          </div>
        </section>
      </main>

      {/* Sleep log sheet */}
      <SleepLogSheet
        isOpen={showSleepLog}
        onClose={() => setShowSleepLog(false)}
        onSubmit={handleSleepLogSubmit}
        date={yesterdayStr}
      />
    </div>
  )
}
