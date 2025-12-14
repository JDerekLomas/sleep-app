/**
 * MuleRouter Asset Generation Script
 *
 * Generates images via Midjourney and videos via Wan for the sleep app
 *
 * Usage: npx tsx scripts/generate-assets.ts
 */

const API_KEY = 'sk-mr-79b55da79b32496b83194ea6704f3cc0f0011b80c3624f6670ebc963169a51ef'
const BASE_URL = 'https://api.mulerouter.ai'

interface ImagePrompt {
  id: string
  filename: string
  type: 'image' | 'gif'
  aspectRatio: '16:9' | '9:16' | '1:1'
  prompt: string
  negativePrompt?: string
}

// Subset of prompts to generate
const prompts: ImagePrompt[] = [
  // Day headers (GIFs via Wan)
  {
    id: 'day1-stars',
    filename: 'day1-stars',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Slowly rotating night sky with gentle star movement, deep indigo to purple gradient, subtle twinkling stars, hypnotic slow motion, vast cosmic feeling, serene and infinite',
  },
  {
    id: 'day2-curtains',
    filename: 'day2-curtains',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Sheer white curtains gently billowing in soft breeze, bedroom window at dusk, soft blue and lavender light filtering through, slow peaceful movement, intimate and cozy atmosphere',
  },
  // Day 1 images (Midjourney)
  {
    id: 'sleep-stages',
    filename: 'sleep-stages',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Abstract layered waves in deep blue and purple tones, representing sleep stages, smooth gradient transitions between layers, dreamy ethereal quality, soft edges, calm ocean-like depth --ar 16:9 --style raw --s 200',
  },
  {
    id: 'hourglass',
    filename: 'hourglass',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Elegant hourglass with golden sand, warm amber lighting from behind, dark moody background, soft bokeh, concept of time and accumulation, peaceful contemplative mood --ar 16:9 --style raw --s 200',
  },
  {
    id: 'sundial',
    filename: 'sundial',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Ancient sundial in soft morning golden light, gentle shadows, weathered stone texture, garden setting out of focus, warm amber tones, concept of natural time and rhythm --ar 16:9 --style raw --s 200',
  },
  {
    id: 'window-light',
    filename: 'window-light',
    type: 'image',
    aspectRatio: '16:9',
    prompt: 'Morning sunlight streaming through window into peaceful room, warm golden rays with visible light particles, soft and inviting, gentle shadows, sense of new beginning --ar 16:9 --style raw --s 200',
  },
  // Evening GIFs (Wan)
  {
    id: 'candle-flame',
    filename: 'candle-flame',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Single candle flame barely flickering in darkness, warm amber glow, intimate and meditative, extremely slow subtle movement, calming hypnotic quality',
  },
  {
    id: 'clouds-dusk',
    filename: 'clouds-dusk',
    type: 'gif',
    aspectRatio: '16:9',
    prompt: 'Soft clouds drifting slowly at dusk, purple and pink gradient sky fading to deep blue, dreamlike slow motion, peaceful and hypnotic',
  },
]

async function generateMidjourneyImage(prompt: ImagePrompt): Promise<string> {
  console.log(`[Midjourney] Starting: ${prompt.id}`)

  const response = await fetch(`${BASE_URL}/vendors/midjourney/v1/tob/diffusion`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: prompt.prompt,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Midjourney API error: ${response.status} - ${error}`)
  }

  const data = await response.json()
  console.log(`[Midjourney] Task created: ${prompt.id}`, data)
  return data.task_id || data.id
}

async function generateWanVideo(prompt: ImagePrompt): Promise<string> {
  console.log(`[Wan] Starting: ${prompt.id}`)

  const response = await fetch(`${BASE_URL}/vendors/alibaba/v1/wan2/video/generation`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: prompt.prompt,
      aspect_ratio: prompt.aspectRatio,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Wan API error: ${response.status} - ${error}`)
  }

  const data = await response.json()
  console.log(`[Wan] Task created: ${prompt.id}`, data)
  return data.task_id || data.id
}

async function pollForResult(endpoint: string, taskId: string, maxAttempts = 60): Promise<any> {
  console.log(`[Poll] Waiting for task: ${taskId}`)

  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(resolve => setTimeout(resolve, 5000)) // 5 second intervals

    const response = await fetch(`${BASE_URL}${endpoint}/${taskId}`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
      },
    })

    if (!response.ok) {
      console.log(`[Poll] Attempt ${i + 1}: ${response.status}`)
      continue
    }

    const data = await response.json()
    console.log(`[Poll] Attempt ${i + 1}: Status = ${data.status}`)

    if (data.status === 'completed' || data.status === 'succeeded' || data.output || data.url) {
      return data
    }

    if (data.status === 'failed' || data.status === 'error') {
      throw new Error(`Task failed: ${JSON.stringify(data)}`)
    }
  }

  throw new Error(`Task timed out after ${maxAttempts} attempts`)
}

async function downloadFile(url: string, filename: string): Promise<void> {
  const response = await fetch(url)
  const buffer = await response.arrayBuffer()
  const fs = await import('fs')
  const path = await import('path')

  const outputDir = path.join(process.cwd(), 'public', 'images')
  fs.mkdirSync(outputDir, { recursive: true })

  const outputPath = path.join(outputDir, filename)
  fs.writeFileSync(outputPath, Buffer.from(buffer))
  console.log(`[Download] Saved: ${outputPath}`)
}

async function main() {
  console.log('Starting asset generation...\n')

  const results: { id: string; success: boolean; error?: string }[] = []

  for (const prompt of prompts) {
    try {
      if (prompt.type === 'image') {
        const taskId = await generateMidjourneyImage(prompt)
        const result = await pollForResult('/vendors/midjourney/v1/tob/diffusion', taskId)

        const imageUrl = result.output?.url || result.url || result.images?.[0]?.url
        if (imageUrl) {
          await downloadFile(imageUrl, `${prompt.filename}.jpg`)
          results.push({ id: prompt.id, success: true })
        } else {
          throw new Error('No image URL in response')
        }
      } else {
        const taskId = await generateWanVideo(prompt)
        const result = await pollForResult('/vendors/alibaba/v1/wan2/video/generation', taskId)

        const videoUrl = result.output?.url || result.url || result.video_url
        if (videoUrl) {
          await downloadFile(videoUrl, `${prompt.filename}.mp4`)
          results.push({ id: prompt.id, success: true })
        } else {
          throw new Error('No video URL in response')
        }
      }
    } catch (error) {
      console.error(`[Error] ${prompt.id}:`, error)
      results.push({ id: prompt.id, success: false, error: String(error) })
    }

    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  console.log('\n=== Generation Complete ===')
  console.log('Results:', results)
}

main().catch(console.error)
