import type { DayContent } from '../types'

export const challengeContent: DayContent[] = [
  {
    dayNumber: 1,
    title: 'day 1',
    subtitle: 'understanding sleep',
    theme: 'Introduction to how sleep works',
    backgroundGif: '/images/day1-stars.gif',
    morningPlaylist: [
      {
        id: 'day1-morning-1',
        title: 'what is sleep',
        type: 'video',
        duration: 180,
        backgroundImage: '/images/sleep-stages.jpg',
        description: 'Your brain moves through waves each night, like tides. Learn about the stages of sleep and why each matters.'
      },
      {
        id: 'day1-morning-2',
        title: 'the sleep drive',
        type: 'video',
        duration: 120,
        backgroundImage: '/images/hourglass.jpg',
        description: 'Sleep pressure builds throughout your day like water filling a vessel. The longer you\'re awake, the stronger the drive.'
      },
      {
        id: 'day1-morning-3',
        title: 'your internal clock',
        type: 'audio',
        duration: 180,
        backgroundImage: '/images/sundial.jpg',
        description: 'How light affects your body\'s sense of time. Your circadian rhythm is always running.'
      }
    ],
    eveningPlaylist: [
      {
        id: 'day1-evening-1',
        title: 'tonight\'s reflection',
        type: 'audio',
        duration: 120,
        backgroundGif: '/images/candle-flame.gif',
        description: 'The day is behind you now. A brief moment to acknowledge its passing.'
      },
      {
        id: 'day1-evening-2',
        title: 'drift',
        type: 'audio',
        duration: 900,
        backgroundGif: '/images/clouds-dusk.gif',
        description: 'Soft ambient tones and distant rain. Let yourself float toward sleep.'
      }
    ],
    task: {
      id: 'day1-task',
      title: 'today\'s practice',
      description: 'spend 10 minutes near a window or outside this morning',
      why: 'morning light helps set your internal clock',
      backgroundImage: '/images/window-light.jpg',
      completed: false
    }
  },
  {
    dayNumber: 2,
    title: 'day 2',
    subtitle: 'your bedroom',
    theme: 'Sleep environment and the bed-sleep connection',
    backgroundGif: '/images/day2-curtains.gif',
    morningPlaylist: [
      {
        id: 'day2-morning-1',
        title: 'the bedroom rules',
        type: 'video',
        duration: 180,
        backgroundImage: '/images/unmade-bed.jpg',
        description: 'Your brain learns by association. The bed is for sleep, nothing else.'
      },
      {
        id: 'day2-morning-2',
        title: 'if you can\'t sleep',
        type: 'video',
        duration: 120,
        backgroundImage: '/images/chair-window.jpg',
        description: 'The 20-minute rule. If you can\'t sleep, get up. This feels counterintuitive, but it works.'
      },
      {
        id: 'day2-morning-3',
        title: 'designing rest',
        type: 'audio',
        duration: 240,
        backgroundImage: '/images/cozy-corner.jpg',
        description: 'Temperature, darkness, sound. Notice what helps you feel ready for sleep.'
      }
    ],
    eveningPlaylist: [
      {
        id: 'day2-evening-1',
        title: 'winding down',
        type: 'audio',
        duration: 300,
        backgroundGif: '/images/sunset-fade.gif',
        description: 'What if the hour before bed was protected time? An introduction to wind-down.'
      },
      {
        id: 'day2-evening-2',
        title: 'body scan',
        type: 'audio',
        duration: 480,
        backgroundImage: '/images/body-shapes.jpg',
        description: 'Start at your feet. You don\'t need to relax them, just notice them.'
      },
      {
        id: 'day2-evening-3',
        title: 'night sounds',
        type: 'audio',
        duration: 1200,
        backgroundGif: '/images/rain-window.gif',
        description: 'Rain and distant thunder. Designed for falling asleep to.'
      }
    ],
    task: {
      id: 'day2-task',
      title: 'today\'s practice',
      description: 'remove one thing from your bedroom that isn\'t about sleep or rest',
      why: 'the pile of laundry. the laptop. the work bag by the door.',
      backgroundImage: '/images/bedroom-morning.jpg',
      completed: false
    }
  },
  {
    dayNumber: 3,
    title: 'day 3',
    subtitle: 'the uncomfortable truth',
    theme: 'The counterintuitive core of CBT-I',
    backgroundGif: '/images/day3-hourglass.gif',
    morningPlaylist: [
      {
        id: 'day3-morning-1',
        title: 'why restriction works',
        type: 'video',
        duration: 240,
        backgroundImage: '/images/coiled-spring.jpg',
        description: 'Spending too much time in bed dilutes sleep. We\'re going to concentrate yours.'
      },
      {
        id: 'day3-morning-2',
        title: 'calculating your window',
        type: 'interactive',
        duration: 300,
        backgroundImage: '/images/clock-abstract.jpg',
        description: 'Based on your logs, we\'ll calculate your initial sleep window. This will expand.'
      },
      {
        id: 'day3-morning-3',
        title: 'the first week is the hardest',
        type: 'audio',
        duration: 180,
        backgroundImage: '/images/predawn-window.jpg',
        description: 'You will feel tired. This is temporary. Your body is learning.'
      },
      {
        id: 'day3-morning-4',
        title: 'staying safe',
        type: 'video',
        duration: 120,
        backgroundImage: '/images/coffee-morning.jpg',
        description: 'Safety notes. Don\'t drive if dangerously sleepy. Use caffeine strategically.'
      }
    ],
    eveningPlaylist: [
      {
        id: 'day3-evening-1',
        title: 'staying up',
        type: 'audio',
        duration: 240,
        backgroundGif: '/images/city-bokeh.gif',
        description: 'What to do during the extra awake hours. These hours are for you.'
      },
      {
        id: 'day3-evening-2',
        title: 'when it\'s time',
        type: 'audio',
        duration: 600,
        backgroundGif: '/images/stars-appearing.gif',
        description: 'Now it\'s time. Your body has earned this rest.'
      }
    ],
    task: {
      id: 'day3-task',
      title: 'today\'s practice',
      description: 'commit to your sleep window for the next 7 days',
      why: 'this will feel hard. that\'s the point. the pressure builds, and real sleep comes.',
      backgroundImage: '/images/calendar-day.jpg',
      completed: false
    }
  }
]

export function getDayContent(dayNumber: number): DayContent | undefined {
  return challengeContent.find(day => day.dayNumber === dayNumber)
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
}
