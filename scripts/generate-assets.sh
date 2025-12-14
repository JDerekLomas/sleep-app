#!/bin/bash

# MuleRouter Asset Generation Script
# Generates images via Midjourney and videos via Wan for the sleep app

API_KEY="sk-mr-79b55da79b32496b83194ea6704f3cc0f0011b80c3624f6670ebc963169a51ef"
BASE_URL="https://api.mulerouter.ai"
OUTPUT_DIR="public/images"

mkdir -p "$OUTPUT_DIR"

# Function to generate Midjourney image
generate_midjourney() {
    local name="$1"
    local prompt="$2"

    echo "[$name] Generating Midjourney image..."

    # Submit task
    response=$(curl -s -X POST "$BASE_URL/vendors/midjourney/v1/tob/diffusion" \
        -H "Authorization: Bearer $API_KEY" \
        -H "Content-Type: application/json" \
        -d "{\"prompt\": \"$prompt\"}")

    task_id=$(echo "$response" | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
    echo "[$name] Task ID: $task_id"

    # Poll for result
    for i in {1..60}; do
        sleep 5
        result=$(curl -s "$BASE_URL/vendors/midjourney/v1/tob/diffusion/$task_id" \
            -H "Authorization: Bearer $API_KEY")

        status=$(echo "$result" | grep -o '"status":"[^"]*"' | cut -d'"' -f4)
        echo "[$name] Poll $i: $status"

        if [ "$status" = "completed" ]; then
            # Get first image URL
            image_url=$(echo "$result" | grep -o 'https://[^"]*result_00.png' | head -1)
            if [ -n "$image_url" ]; then
                echo "[$name] Downloading: $image_url"
                curl -s -o "$OUTPUT_DIR/$name.jpg" "$image_url"
                echo "[$name] Saved: $OUTPUT_DIR/$name.jpg"
                return 0
            fi
        fi

        if [ "$status" = "failed" ]; then
            echo "[$name] FAILED"
            return 1
        fi
    done

    echo "[$name] TIMEOUT"
    return 1
}

# Function to generate Wan video
generate_wan() {
    local name="$1"
    local prompt="$2"

    echo "[$name] Generating Wan video..."

    # Submit task
    response=$(curl -s -X POST "$BASE_URL/vendors/alibaba/v1/wan2/video/generation" \
        -H "Authorization: Bearer $API_KEY" \
        -H "Content-Type: application/json" \
        -d "{\"model\": \"wan2.2-t2v-plus\", \"prompt\": \"$prompt\"}")

    task_id=$(echo "$response" | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
    echo "[$name] Task ID: $task_id"

    # Poll for result (videos take longer)
    for i in {1..120}; do
        sleep 10
        result=$(curl -s "$BASE_URL/vendors/alibaba/v1/wan2/video/generation/$task_id" \
            -H "Authorization: Bearer $API_KEY")

        status=$(echo "$result" | grep -o '"status":"[^"]*"' | cut -d'"' -f4)
        echo "[$name] Poll $i: $status"

        if [ "$status" = "completed" ] || [ "$status" = "succeeded" ]; then
            # Get video URL
            video_url=$(echo "$result" | grep -o '"url":"[^"]*"' | head -1 | cut -d'"' -f4)
            if [ -n "$video_url" ]; then
                echo "[$name] Downloading: $video_url"
                curl -s -o "$OUTPUT_DIR/$name.mp4" "$video_url"
                echo "[$name] Saved: $OUTPUT_DIR/$name.mp4"
                return 0
            fi
        fi

        if [ "$status" = "failed" ]; then
            echo "[$name] FAILED"
            return 1
        fi
    done

    echo "[$name] TIMEOUT"
    return 1
}

echo "=== Starting Asset Generation ==="
echo ""

# Generate images in parallel batches
echo "--- Generating Midjourney Images ---"

generate_midjourney "sleep-stages" "Abstract layered waves in deep blue and purple tones, representing sleep stages, smooth gradient transitions between layers, dreamy ethereal quality, soft edges, calm ocean-like depth --ar 16:9 --style raw --s 200" &
generate_midjourney "hourglass" "Elegant hourglass with golden sand, warm amber lighting from behind, dark moody background, soft bokeh, concept of time and accumulation, peaceful contemplative mood --ar 16:9 --style raw --s 200" &
generate_midjourney "sundial" "Ancient sundial in soft morning golden light, gentle shadows, weathered stone texture, garden setting out of focus, warm amber tones, concept of natural time and rhythm --ar 16:9 --style raw --s 200" &
generate_midjourney "window-light" "Morning sunlight streaming through window into peaceful room, warm golden rays with visible light particles, soft and inviting, gentle shadows, sense of new beginning --ar 16:9 --style raw --s 200" &

wait
echo ""

generate_midjourney "unmade-bed" "Unmade bed with soft white linens in gentle morning light, inviting and cozy, minimal bedroom, warm neutral tones with soft lavender shadows, peaceful and restful mood --ar 16:9 --style raw --s 200" &
generate_midjourney "chair-window" "Comfortable reading chair by window at night, soft lamp light, person silhouette barely visible, peaceful not frustrated energy, cozy corner, muted blue and amber tones --ar 16:9 --style raw --s 200" &
generate_midjourney "cozy-corner" "Cozy bedroom corner with soft reading lamp and book, warm amber light, comfortable textiles, intimate atmosphere, restful and inviting, minimal composition --ar 16:9 --style raw --s 200" &
generate_midjourney "body-shapes" "Abstract soft organic shapes suggesting human form, muted lavender and teal colors, smooth gradients, peaceful and calming, body awareness concept, minimal and gentle --ar 16:9 --style raw --s 200" &

wait
echo ""

generate_midjourney "bedroom-morning" "Clean minimal bedroom in soft morning light, phone on nightstand, sense of peaceful awakening, warm neutral tones, uncluttered space, restful atmosphere --ar 16:9 --style raw --s 200" &
generate_midjourney "coiled-spring" "Coiled metal spring in dramatic lighting, concept of tension and potential energy, dark moody background with amber highlight, artistic macro photography, sense of stored power --ar 16:9 --style raw --s 200" &
generate_midjourney "clock-abstract" "Abstract clock face with soft blurred edges, concept of time without pressure, muted indigo and lavender tones, dreamy and peaceful, minimal hands barely visible --ar 16:9 --style raw --s 200" &
generate_midjourney "predawn-window" "Person silhouette looking out window at pre-dawn sky, deep blue transitioning to subtle purple, contemplative mood, bedroom interior barely visible --ar 16:9 --style raw --s 200" &

wait
echo ""

generate_midjourney "coffee-morning" "Single coffee cup in soft morning window light, steam rising gently, warm amber and cream tones, peaceful morning ritual, minimal composition, inviting and comforting --ar 16:9 --style raw --s 200" &
generate_midjourney "calendar-day" "Single calendar page or day highlighted in soft warm light, concept of commitment and time, minimal and elegant, amber accent on otherwise muted tones --ar 16:9 --style raw --s 200" &
generate_midjourney "onboarding-ready" "Silhouette of person standing at window looking at night sky with distant stars, soft blue and purple interior lighting, contemplative mood, bedroom setting --ar 9:16 --style raw --s 200" &

wait
echo ""

echo "--- Generating Wan Videos ---"

# Videos take longer, run fewer in parallel
generate_wan "day1-stars" "Slowly rotating night sky with gentle star movement, deep indigo to purple gradient, subtle twinkling stars, hypnotic slow motion, vast cosmic feeling, serene and infinite" &
generate_wan "day2-curtains" "Sheer white curtains gently billowing in soft breeze, bedroom window at dusk, soft blue and lavender light filtering through, slow peaceful movement, intimate atmosphere" &

wait

generate_wan "day3-hourglass" "Sand falling slowly through hourglass, dark moody background with subtle amber light on glass, hypnotic slow motion, macro detail on sand grains, concept of time and patience" &
generate_wan "candle-flame" "Single candle flame barely flickering in darkness, warm amber glow, intimate and meditative, extremely slow subtle movement, calming hypnotic quality" &

wait

generate_wan "clouds-dusk" "Soft clouds drifting slowly at dusk, purple and pink gradient sky fading to deep blue, dreamlike slow motion, peaceful and hypnotic" &
generate_wan "sunset-fade" "Sunset colors slowly fading from warm amber to deep purple to night blue, smooth gradient transition, peaceful end of day, abstract sky" &

wait

generate_wan "rain-window" "Rain droplets slowly running down window glass at night, soft blur of distant lights through water, hypnotic slow motion, blue and amber bokeh" &
generate_wan "city-bokeh" "City lights at night as soft bokeh circles, gentle twinkling, deep blue and amber colors, abstract and dreamlike, slow subtle movement" &

wait

generate_wan "stars-appearing" "Stars slowly appearing in darkening twilight sky, deep indigo fading from purple horizon, gentle twinkling, peaceful transition from dusk to night" &
generate_wan "onboarding-welcome" "Slow-moving aurora borealis over dark mountain silhouettes, deep indigo and teal sky with soft lavender and amber light ribbons, ethereal and calming" &

wait

echo ""
echo "=== Asset Generation Complete ==="
echo "Files saved to: $OUTPUT_DIR"
ls -la "$OUTPUT_DIR"
