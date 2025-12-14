// Content types
export type ContentType = 'video' | 'audio' | 'interactive'

export interface PlaylistItem {
  id: string
  title: string
  type: ContentType
  duration: number // in seconds
  backgroundImage?: string
  backgroundGif?: string
  description?: string
  mediaUrl?: string
}

export interface DailyTask {
  id: string
  title: string
  description: string
  why?: string
  backgroundImage?: string
  completed: boolean
}

export interface DayContent {
  dayNumber: number
  title: string
  subtitle: string
  theme: string
  backgroundGif?: string
  morningPlaylist: PlaylistItem[]
  eveningPlaylist: PlaylistItem[]
  task: DailyTask
}

// Sleep log types
export interface SleepLog {
  id: string
  userId: string
  date: string // ISO date
  bedTime: string // HH:mm
  wakeTime: string // HH:mm
  sleepOnsetMinutes?: number
  awakenings?: number
  qualityRating: number // 1-5
  notes?: string
  createdAt: string
}

// User types
export interface UserProfile {
  id: string
  displayName?: string
  challengeStartDate?: string
  onboardingComplete: boolean
  createdAt: string
}

export interface OnboardingAnswers {
  fallingAsleepDifficulty: number // 0-4
  stayingAsleepDifficulty: number // 0-4
  wakingEarlyDifficulty: number // 0-4
  sleepSatisfaction: number // 0-4
  dailyImpairment: number // 0-4
  usualBedTime: string // HH:mm
  usualWakeTime: string // HH:mm
}

// Challenge progress
export interface ChallengeProgress {
  id: string
  userId: string
  dayNumber: number
  completed: boolean
  playlistWatched: boolean
  taskCompleted: boolean
  completedAt?: string
}
