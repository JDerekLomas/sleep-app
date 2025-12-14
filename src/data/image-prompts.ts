/**
 * MuleRouter Image Generation Prompts
 *
 * API Key: sk-mr-79b55da79b32496b83194ea6704f3cc0f0011b80c3624f6670ebc963169a51ef
 *
 * Use Midjourney for static images
 * Use Wan text-to-video for animated GIF backgrounds
 *
 * Style Guide:
 * - Color palette: deep indigo, soft lavender, muted teal, warm amber accents
 * - Mood: dreamy, calm, twilight, ethereal
 * - Avoid: harsh contrast, bright whites, clinical/medical imagery
 * - Aspect ratio: 16:9 for cards, 9:16 for full-screen mobile
 */

export interface ImagePrompt {
  id: string
  filename: string
  type: 'image' | 'gif'
  aspectRatio: '16:9' | '9:16' | '1:1'
  prompt: string
  negativePrompt?: string
  usedIn: string[]
}

// ============================================
// ONBOARDING SCREENS (9:16 mobile full-screen)
// ============================================

export const onboardingPrompts: ImagePrompt[] = [
  {
    id: 'onboarding-welcome',
    filename: 'onboarding-welcome.gif',
    type: 'gif',
    aspectRatio: '9:16',
    prompt: 'Slow-moving aurora borealis over dark mountain silhouettes, deep indigo and teal sky with soft lavender and amber light ribbons, ethereal and calming atmosphere, minimal stars visible, gentle slow motion, dreamlike quality, 4k cinematic',
    negativePrompt: 'bright colors, harsh light, daytime, people, text, logos',
    usedIn: ['Onboarding welcome screen']
  },
  {
    id: 'onboarding-ready',
    filename: 'onboarding-ready.jpg',
    type: 'image',
    aspectRatio: '9:16',
    prompt: 'Silhouette of person standing at window looking at night sky with distant stars, soft blue and purple interior lighting, contemplative mood, bedroom setting barely visible, peaceful atmosphere, cinematic composition, moody lighting',
    negativePrompt: 'face visible, bright lights, daytime, cluttered room',
    usedIn: ['Onboarding completion screen']
  },
  {
    id: 'onboarding-sleep-window',
    filename: 'onboarding-sleep-window.jpg',
    type: 'image',
    aspectRatio: '9:16',
    prompt: 'Bedroom window at night with soft moonlight streaming through sheer curtains, deep blue tones with subtle lavender highlights, peaceful nighttime scene, minimal furniture silhouette, dreamy atmosphere',
    negativePrompt: 'harsh moonlight, cluttered, people, bright colors',
    usedIn: ['Sleep window setup screen']
  }
]

// ============================================
// DAY HEADER BACKGROUNDS (16:9 hero GIFs)
// ============================================

export const dayHeaderPrompts: ImagePrompt[] = [
  {
    id: 'day1-stars',
    filename: 'day1-stars.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Slowly rotating night sky with gentle star movement, deep indigo to purple gradient, subtle twinkling stars, hypnotic slow motion, vast cosmic feeling, minimal light pollution, serene and infinite',
    negativePrompt: 'shooting stars, bright, fast motion, planets, moon',
    usedIn: ['Day 1 header - Understanding Sleep']
  },
  {
    id: 'day2-curtains',
    filename: 'day2-curtains.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Sheer white curtains gently billowing in soft breeze, bedroom window at dusk, soft blue and lavender light filtering through, slow peaceful movement, intimate and cozy atmosphere, minimal composition',
    negativePrompt: 'harsh light, outdoors visible, fast movement, bright colors',
    usedIn: ['Day 2 header - Your Bedroom']
  },
  {
    id: 'day3-hourglass',
    filename: 'day3-hourglass.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Sand falling slowly through hourglass, dark moody background with subtle amber light on glass, hypnotic slow motion, macro detail on sand grains, concept of time and patience, elegant minimal composition',
    negativePrompt: 'bright background, colorful, fast motion, multiple objects',
    usedIn: ['Day 3 header - Sleep Restriction']
  }
]

// ============================================
// DAY 1 CONTENT CARDS (16:9)
// ============================================

export const day1Prompts: ImagePrompt[] = [
  {
    id: 'sleep-stages',
    filename: 'sleep-stages.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Abstract layered waves in deep blue and purple tones, representing sleep stages, smooth gradient transitions between layers, dreamy ethereal quality, soft edges, calm ocean-like depth',
    negativePrompt: 'sharp edges, bright colors, text, graphs, medical imagery',
    usedIn: ['Day 1 - What is sleep (video card)']
  },
  {
    id: 'hourglass',
    filename: 'hourglass.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Elegant hourglass with golden sand, warm amber lighting from behind, dark moody background, soft bokeh, concept of time and accumulation, peaceful contemplative mood',
    negativePrompt: 'bright background, multiple hourglasses, cluttered',
    usedIn: ['Day 1 - The sleep drive (video card)']
  },
  {
    id: 'sundial',
    filename: 'sundial.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Ancient sundial in soft morning golden light, gentle shadows, weathered stone texture, garden setting out of focus, warm amber tones, concept of natural time and rhythm',
    negativePrompt: 'harsh shadows, modern objects, bright midday sun',
    usedIn: ['Day 1 - Your internal clock (audio card)']
  },
  {
    id: 'candle-flame',
    filename: 'candle-flame.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Single candle flame barely flickering in darkness, warm amber glow on surrounding darkness, intimate and meditative, extremely slow subtle movement, macro detail, calming hypnotic quality',
    negativePrompt: 'multiple candles, bright room, fast flickering, wind',
    usedIn: ['Day 1 - Tonight\'s reflection (evening audio)']
  },
  {
    id: 'clouds-dusk',
    filename: 'clouds-dusk.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Soft clouds drifting slowly at dusk, purple and pink gradient sky fading to deep blue, dreamlike slow motion, peaceful and hypnotic, gentle color transitions',
    negativePrompt: 'storm clouds, bright daylight, fast movement, sun visible',
    usedIn: ['Day 1 - Drift (sleep sounds)']
  },
  {
    id: 'window-light',
    filename: 'window-light.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Morning sunlight streaming through window into peaceful room, warm golden rays with visible light particles, soft and inviting, gentle shadows, sense of new beginning',
    negativePrompt: 'harsh direct sun, cluttered room, people',
    usedIn: ['Day 1 - Morning task card']
  }
]

// ============================================
// DAY 2 CONTENT CARDS (16:9)
// ============================================

export const day2Prompts: ImagePrompt[] = [
  {
    id: 'unmade-bed',
    filename: 'unmade-bed.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Unmade bed with soft white linens in gentle morning light, inviting and cozy, minimal bedroom, warm neutral tones with soft lavender shadows, peaceful and restful mood',
    negativePrompt: 'messy room, bright colors, people, cluttered nightstand',
    usedIn: ['Day 2 - The bedroom rules (video card)']
  },
  {
    id: 'chair-window',
    filename: 'chair-window.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Comfortable reading chair by window at night, soft lamp light, person silhouette barely visible, peaceful not frustrated energy, cozy corner, muted blue and amber tones',
    negativePrompt: 'bright lights, daytime, stressed person, cluttered',
    usedIn: ['Day 2 - If you can\'t sleep (video card)']
  },
  {
    id: 'cozy-corner',
    filename: 'cozy-corner.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Cozy bedroom corner with soft reading lamp and book, warm amber light, comfortable textiles, intimate atmosphere, restful and inviting, minimal composition',
    negativePrompt: 'bright overhead light, electronics, clutter',
    usedIn: ['Day 2 - Designing rest (audio card)']
  },
  {
    id: 'sunset-fade',
    filename: 'sunset-fade.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Sunset colors slowly fading from warm amber to deep purple to night blue, smooth gradient transition, time-lapse feeling but very slow, peaceful end of day, abstract sky',
    negativePrompt: 'sun visible, landscape, clouds, fast motion',
    usedIn: ['Day 2 - Winding down (evening audio)']
  },
  {
    id: 'body-shapes',
    filename: 'body-shapes.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Abstract soft organic shapes suggesting human form, muted lavender and teal colors, smooth gradients, peaceful and calming, body awareness concept, minimal and gentle',
    negativePrompt: 'detailed anatomy, bright colors, sharp edges',
    usedIn: ['Day 2 - Body scan (audio card)']
  },
  {
    id: 'rain-window',
    filename: 'rain-window.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Rain droplets slowly running down window glass at night, soft blur of distant lights through water, hypnotic slow motion, blue and amber bokeh, peaceful and meditative',
    negativePrompt: 'storm, lightning, heavy rain, daytime',
    usedIn: ['Day 2 - Night sounds (sleep audio)']
  },
  {
    id: 'bedroom-morning',
    filename: 'bedroom-morning.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Clean minimal bedroom in soft morning light, phone on nightstand, sense of peaceful awakening, warm neutral tones, uncluttered space, restful atmosphere',
    negativePrompt: 'messy, bright colors, person in bed',
    usedIn: ['Day 2 - Morning task card']
  }
]

// ============================================
// DAY 3 CONTENT CARDS (16:9)
// ============================================

export const day3Prompts: ImagePrompt[] = [
  {
    id: 'coiled-spring',
    filename: 'coiled-spring.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Coiled metal spring in dramatic lighting, concept of tension and potential energy, dark moody background with amber highlight, artistic macro photography, sense of stored power about to release',
    negativePrompt: 'colorful, multiple springs, industrial setting',
    usedIn: ['Day 3 - Why restriction works (video card)']
  },
  {
    id: 'clock-abstract',
    filename: 'clock-abstract.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Abstract clock face with soft blurred edges, concept of time without pressure, muted indigo and lavender tones, dreamy and peaceful, minimal hands barely visible, ethereal quality',
    negativePrompt: 'sharp details, bright colors, alarm clock, digital',
    usedIn: ['Day 3 - Calculating your window (interactive card)']
  },
  {
    id: 'predawn-window',
    filename: 'predawn-window.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Person silhouette looking out window at pre-dawn sky, deep blue transitioning to subtle purple, contemplative mood, bedroom interior barely visible, sense of early morning quiet',
    negativePrompt: 'face visible, bright sky, daytime, happy expression',
    usedIn: ['Day 3 - The first week is hardest (audio card)']
  },
  {
    id: 'coffee-morning',
    filename: 'coffee-morning.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Single coffee cup in soft morning window light, steam rising gently, warm amber and cream tones, peaceful morning ritual, minimal composition, inviting and comforting',
    negativePrompt: 'multiple cups, food, busy background, people',
    usedIn: ['Day 3 - Staying safe (video card)']
  },
  {
    id: 'city-bokeh',
    filename: 'city-bokeh.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'City lights at night as soft bokeh circles, gentle twinkling, deep blue and amber colors, abstract and dreamlike, slow subtle movement, peaceful urban nightscape',
    negativePrompt: 'sharp buildings, cars, people, bright lights',
    usedIn: ['Day 3 - Staying up (evening audio)']
  },
  {
    id: 'stars-appearing',
    filename: 'stars-appearing.gif',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Stars slowly appearing in darkening twilight sky, deep indigo fading from purple horizon, gentle twinkling, peaceful transition from dusk to night, hypnotic slow reveal',
    negativePrompt: 'moon, clouds, landscape, fast motion',
    usedIn: ['Day 3 - When it\'s time (sleep audio)']
  },
  {
    id: 'calendar-day',
    filename: 'calendar-day.jpg',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Single calendar page or day highlighted in soft warm light, concept of commitment and time, minimal and elegant, amber accent on otherwise muted tones, sense of beginning',
    negativePrompt: 'full calendar, multiple dates, cluttered, digital',
    usedIn: ['Day 3 - Morning task card']
  }
]

// ============================================
// UTILITY: Get all prompts as flat array
// ============================================

export const allPrompts: ImagePrompt[] = [
  ...onboardingPrompts,
  ...dayHeaderPrompts,
  ...day1Prompts,
  ...day2Prompts,
  ...day3Prompts
]

// Images needed: 22 total
// - 3 onboarding screens (2 images, 1 gif)
// - 3 day header gifs
// - 6 Day 1 cards (4 images, 2 gifs)
// - 6 Day 2 cards (4 images, 2 gifs)
// - 6 Day 3 cards (5 images, 2 gifs... wait that's 7, let me recount)

// Summary:
// Static images (Midjourney): 15
// Animated GIFs (Wan): 9
// Total: 24 assets for Days 1-3

export function getPromptById(id: string): ImagePrompt | undefined {
  return allPrompts.find(p => p.id === id)
}

export function getGifPrompts(): ImagePrompt[] {
  return allPrompts.filter(p => p.type === 'gif')
}

export function getImagePrompts(): ImagePrompt[] {
  return allPrompts.filter(p => p.type === 'image')
}
