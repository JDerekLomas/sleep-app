import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui'

type OnboardingStep = 'welcome' | 'assessment' | 'sleep-window' | 'ready'

interface AssessmentAnswers {
  fallingAsleep: number
  stayingAsleep: number
  wakingEarly: number
  satisfaction: number
  worry: number
}

export function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState<OnboardingStep>('welcome')
  const [assessmentIndex, setAssessmentIndex] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswers>({
    fallingAsleep: 2,
    stayingAsleep: 2,
    wakingEarly: 2,
    satisfaction: 2,
    worry: 2
  })
  const [bedTime, setBedTime] = useState('23:00')
  const [wakeTime, setWakeTime] = useState('07:00')

  const assessmentQuestions = [
    { key: 'fallingAsleep', question: 'how hard is it to fall asleep?', low: 'not at all', high: 'very' },
    { key: 'stayingAsleep', question: 'how often do you wake during the night?', low: 'rarely', high: 'often' },
    { key: 'wakingEarly', question: 'how often do you wake too early?', low: 'rarely', high: 'often' },
    { key: 'satisfaction', question: 'how satisfied are you with your sleep?', low: 'very', high: 'not at all' },
    { key: 'worry', question: 'how worried are you about your sleep?', low: 'not at all', high: 'very' }
  ]

  const handleAssessmentAnswer = (value: number) => {
    const currentQuestion = assessmentQuestions[assessmentIndex]
    setAnswers(prev => ({ ...prev, [currentQuestion.key]: value }))

    if (assessmentIndex < assessmentQuestions.length - 1) {
      setAssessmentIndex(prev => prev + 1)
    } else {
      setStep('sleep-window')
    }
  }

  const handleComplete = () => {
    // TODO: Save to Supabase
    localStorage.setItem('onboarding_complete', 'true')
    localStorage.setItem('challenge_start', new Date().toISOString())
    localStorage.setItem('sleep_window', JSON.stringify({ bedTime, wakeTime }))
    localStorage.setItem('assessment', JSON.stringify(answers))
    navigate('/')
  }

  // Welcome screen
  if (step === 'welcome') {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Aurora background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/onboarding-welcome.jpg)' }}
        />
        {/* Scrim for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-twilight-900 via-twilight-900/60 to-transparent" />

        {/* Content */}
        <div className="relative flex-1 flex flex-col justify-end p-8 pb-16">
          <h1 className="text-5xl font-light text-cream-100 lowercase tracking-wide leading-tight">
            rest is<br />coming
          </h1>
          <p className="text-lg text-lavender-300 mt-4 lowercase max-w-xs">
            a 30-day journey to better sleep
          </p>

          <Button
            onClick={() => setStep('assessment')}
            className="mt-12 w-full"
            size="lg"
          >
            begin
          </Button>
        </div>
      </div>
    )
  }

  // Assessment questions
  if (step === 'assessment') {
    const current = assessmentQuestions[assessmentIndex]
    const currentValue = answers[current.key as keyof AssessmentAnswers]

    return (
      <div className="min-h-screen flex flex-col">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/onboarding-assessment.jpg)' }}
        />
        {/* Scrim for text readability */}
        <div className="absolute inset-0 bg-twilight-900/70" />

        {/* Progress dots */}
        <div className="relative p-6 flex justify-center gap-2">
          {assessmentQuestions.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === assessmentIndex
                  ? 'bg-amber-500 w-6'
                  : i < assessmentIndex
                    ? 'bg-amber-500/50'
                    : 'bg-twilight-600'
              }`}
            />
          ))}
        </div>

        {/* Question */}
        <div className="relative flex-1 flex flex-col justify-center p-8">
          <p className="text-xs text-lavender-400 uppercase tracking-wider mb-4">
            question {assessmentIndex + 1} of {assessmentQuestions.length}
          </p>
          <h2 className="text-3xl font-light text-cream-100 lowercase leading-snug">
            {current.question}
          </h2>

          {/* Slider */}
          <div className="mt-12">
            <input
              type="range"
              min="0"
              max="4"
              value={currentValue}
              onChange={(e) => {
                const value = parseInt(e.target.value)
                setAnswers(prev => ({ ...prev, [current.key]: value }))
              }}
              className="w-full h-2 bg-twilight-700 rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-6
                [&::-webkit-slider-thumb]:h-6
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-amber-500
                [&::-webkit-slider-thumb]:shadow-lg
                [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <div className="flex justify-between mt-3">
              <span className="text-sm text-lavender-400 lowercase">{current.low}</span>
              <span className="text-sm text-lavender-400 lowercase">{current.high}</span>
            </div>
          </div>

          {/* Continue button */}
          <Button
            onClick={() => handleAssessmentAnswer(currentValue)}
            className="mt-12 w-full"
            size="lg"
          >
            {assessmentIndex < assessmentQuestions.length - 1 ? 'next' : 'continue'}
          </Button>

          {/* Back button */}
          {assessmentIndex > 0 && (
            <button
              onClick={() => setAssessmentIndex(prev => prev - 1)}
              className="mt-4 text-lavender-400 hover:text-cream-100 transition-colors lowercase"
            >
              back
            </button>
          )}
        </div>
      </div>
    )
  }

  // Sleep window setup
  if (step === 'sleep-window') {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/onboarding-sleep-window.jpg)' }}
        />
        {/* Scrim for text readability */}
        <div className="absolute inset-0 bg-twilight-900/70" />

        <div className="relative flex-1 flex flex-col justify-center p-8">
          <p className="text-xs text-lavender-400 uppercase tracking-wider mb-4">
            your sleep window
          </p>
          <h2 className="text-3xl font-light text-cream-100 lowercase leading-snug mb-12">
            when do you usually sleep?
          </h2>

          {/* Bed time */}
          <div className="mb-8">
            <label className="text-sm text-lavender-400 lowercase block mb-3">
              i usually go to bed around
            </label>
            <input
              type="time"
              value={bedTime}
              onChange={(e) => setBedTime(e.target.value)}
              className="w-full bg-twilight-700 border border-twilight-600 rounded-xl px-4 py-4
                text-2xl text-cream-100 text-center
                focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Wake time */}
          <div className="mb-8">
            <label className="text-sm text-lavender-400 lowercase block mb-3">
              i usually wake up around
            </label>
            <input
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full bg-twilight-700 border border-twilight-600 rounded-xl px-4 py-4
                text-2xl text-cream-100 text-center
                focus:outline-none focus:border-amber-500"
            />
          </div>

          <Button
            onClick={() => setStep('ready')}
            className="mt-8 w-full"
            size="lg"
          >
            continue
          </Button>

          <button
            onClick={() => {
              setStep('assessment')
              setAssessmentIndex(assessmentQuestions.length - 1)
            }}
            className="mt-4 text-lavender-400 hover:text-cream-100 transition-colors lowercase"
          >
            back
          </button>
        </div>
      </div>
    )
  }

  // Ready screen
  if (step === 'ready') {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/onboarding-ready.jpg)' }}
        />
        {/* Scrim for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-twilight-900 via-twilight-900/60 to-transparent" />

        {/* Content */}
        <div className="relative flex-1 flex flex-col justify-end p-8 pb-16">
          <p className="text-xs text-amber-400 uppercase tracking-wider mb-4">
            you're ready
          </p>
          <h1 className="text-4xl font-light text-cream-100 lowercase tracking-wide leading-tight">
            your 30 nights<br />begin now
          </h1>
          <p className="text-lg text-lavender-300 mt-4 lowercase max-w-xs">
            we'll start with understanding your sleep
          </p>

          <Button
            onClick={handleComplete}
            className="mt-12 w-full"
            size="lg"
          >
            see day 1
          </Button>
        </div>
      </div>
    )
  }

  return null
}
