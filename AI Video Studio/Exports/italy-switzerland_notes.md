# Italy and Switzerland family trip (v1, 9:16, 64 s)

**File:** `italy-switzerland_v1_9x16.mp4` · source in `italy-switzerland_source/`

## What I studied
The two reference reels in Drive (`AI Video Studio/References`, both by shotby__sachinn, 60 s, 1080x1920):
- one illustrated papercut-style story per reel, a recurring young traveller as the guide
- a new picture about every 3 s, each with a slow push-in or parallax, soft cut-paper shadows, warm muted colours
- narration carries the story; the picture changes on the word, not on a beat
- a short "place to place" logic: travel scene, arrival scene, detail scene

## What I made
- **Story:** the 4-day itinerary from the Drive PDF (Milan base, Venice, Ticino, Lake Como), told in 19 scenes, one per spoken line. Dates and places come from the PDF; nothing else is invented.
- **Look:** layered cut-paper vector art drawn as code (Remotion), paper grain, drop shadows per layer, parallax camera on every scene, a three-person family (dad, mum, toddler) as the recurring guides, day tags as paper labels, a hand-built route map and a ticket end card.
- **Voice:** a clone of my own voice from the first 9 s of `voice-recording-part 1.m4a`, made with **OmniVoice** (k2-fsa, zero-shot cloning, run on CPU). Script follows `voice.md`: short lines, "lovely, lovely", "slowly by slowly", "the family is first", no hype words, no names of son/town/employer.
- **Sound:** synthesised nylon-guitar and pad bed, paper whooshes on each cut, small pops on day tags, ducked under the voice, then loudness-normalised with ffmpeg.

## Rebuild
1. `python build_audio.py <lines_dir> <out_dir>` (writes `src/timing.json` from the real line lengths, plus voice and mix)
2. `npx remotion render Trip out/trip_silent.mp4 --codec=h264 --crf=17`
3. `ffmpeg -i out/trip_silent.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest out.mp4`
Quick visual check of every scene: `npx remotion render Check out/chk --sequence --image-format=jpeg`

## Not in this version
- Real family photos or footage: none were in the Drive folder, so every picture is drawn.
- The painterly detail of the references. These are cleaner and simpler flat paper-cut scenes.
