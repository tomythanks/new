---
name: poh-story-short-code
description: Path of the Heart story Short with faces (Ruth) built entirely by code, with no new images, from her saved clip and stills plus 3D scenes. Use when Tomy will not make Gemini images by hand.
---

# POH story Short, built by code

A 55 to 70 second emotional story with a KJV verse, made without any new AI image. Ruth's face comes from a saved moving clip and saved stills; objects are ray-traced 3D scenes rendered with Blender from Python.

Use `poh-story-short-gemini` instead when Tomy will make, or has sent, images from the Gemini app. Tomy prefers that look, so say once that it is an option. Write to Tomy in Vietnamese. Everything in the video is English.

## What code can and cannot do
- Code cannot draw a new believable face. Tomy rejected drawn people and silhouettes as ugly. Show faces only from `library/`.
- So write the story around what exists: Ruth looking at her phone, putting it down, praying, smiling through tears; Ruth looking up, in winter, in summer, startled, hugging her son Daniel, touching his cheek, looking at the viewer; Daniel reading a card; hands holding a blank card.
- A new character appears only as a shadow, a hand-written name or a sound. If the story needs a new face, use the Gemini skill.
- To avoid showing the same shots in every video, change the crop, grade, season and order, and lean on new 3D objects.

## Rules
- Audience: US Christian women 45 to 65. Simple, warm words.
- KJV word for word, checked this session (KJV text files: `tools/value-shorts-kit/kjv/` in the same repo). Never depict Jesus. No prosperity promises, no fear bait, no em dashes.
- No selling in the voiceover. The product fits the story.
- Borrow only the structure of a reference video, never its lines, characters or symbols.
- Free only: no paid API, no credits, unless Tomy approves the spend.

## Kit
Everything is in the public repo `tomythanks/new`, branch `main`, folder `tools/poh-story-short-kit/`. Fetch it without asking Tomy for files or access:
```bash
curl -sSfL --retry 6 --retry-delay 5 https://raw.githubusercontent.com/tomythanks/new/main/tools/poh-story-short-kit/get.sh -o /tmp/get.sh && bash /tmp/get.sh ~/film && cd ~/film && bash setup.sh 3d
```
If curl answers 429, run this instead: `git clone --depth 1 --filter=blob:none --sparse https://github.com/tomythanks/new ~/kitrepo && git -C ~/kitrepo sparse-checkout set tools/poh-story-short-kit && cp -r ~/kitrepo/tools/poh-story-short-kit ~/film`. Do not rebuild the kit from memory.

- `film.py` (run it with no argument for the commands), `examples/code-only.json` (a finished film made this way).
- `b3d/scene.py` has the building blocks (wood, lamp, cup, flowers, phone, card, window, lights); `b3d/shots.py` has the scenes.

## Steps
1. **Script, then stop for Tomy's OK:** about 25 short lines, 130 to 160 words. Shape: a concrete hook in the first 3 seconds; an ache the viewer knows; a small faithful act; the verse on a card; time passing; a turn (knock, letter, call); the object reveals the love; then speak to the viewer without promising an outcome; last line asks them to send it to someone. The last picture leads back into the first.
2. **Write `film.json`** from the example.
   - Times: `"8"` = start of line 8, `"8.3"` = its third word, `"8e"` = its end, each with an optional `+0.5` or `-0.2`.
   - `clip` with `ss` (start second) and `speed`. Ruth's clip: 0 to 4.9 looks at the phone, 4.9 to 8.8 puts it down, 8.9 to 15 prays, with a soft smile and tears at the end. Do not cross those cuts inside one shot.
   - `season`: `winter` (frost and snow) or `summer` (golden light) lets one clip pass for the whole year. `grade`: warm, moon, golden, winter, winter_night, summer, bright.
   - `image` for library stills; `card` prints text on the blank card in `hands-holding-blank-card.png` (`examples/with-images.json` has its `quad`).
   - `scene`: `win` (night window), `card` (new card), `verse` (words light up as spoken), `door` (`knocks` times, `open` time), `worn` (old card, a visitor's shadow leans in), `name` (close-up of the name, `tear` time), `phone` (dark phone), `blank` (card with no name, and a pen).
   - `from` and `to` = [centre x, centre y, zoom]. Shots last 1 to 5 seconds. Return to Ruth's face at least every 10 seconds.
   - `gap` = silence after a line, `turn` = where the music lifts. `verse_lines` must match `card.lines`.
3. **New 3D object.** Add a branch in `b3d/shots.py` and an entry in `SC` in `film.py`. Test at 240 to 300 px wide and 8 to 16 samples first.
   - Where nothing moves, render one 1080 px still and push in with `from` and `to`. Render several frames only for real movement.
   - Add a warm key light and a cool window light. Let the sun through the window wall. Cover glossy floors with a rug.
   - Commit good new scenes back to the kit in the repo and run `bash manifest.sh`.
4. **Build.**
```bash
python3 film.py voice && python3 film.py check && python3 film.py prep
python3 film.py scenes      # slow: 20 to 60 s per frame, cached in r/; run it while you work on the rest
python3 film.py stills      # look at work/sheet.jpg and fix before rendering
python3 film.py render && python3 film.py mix && python3 film.py join out.mp4
```
   Run independent steps at the same time. Rendering takes about 2 to 3 minutes. After a fix, render only that shot: `python3 film.py render 7`. Door and window frames come ready; delete any other `r/<scene>_*.png` when the card text changes.
5. **Check** `work/sheet.jpg` and `work/final.jpg`: dark or flat scenes, captions covering a face or the verse, repeated expressions. Loudness near -15 LUFS, peak below -1 dB.
6. **Show Tomy the MP4.** Say honestly where Ruth's shots repeat, that you could not hear the audio, and which seconds to listen to.

## Posting: once Tomy approves a video, post it to every channel, without asking again
1. In `tomythanks/new`, add `videos/<slug>/<slug>-short.mp4` and `<slug>-cover.jpg`, commit to `main`, take the commit SHA. The video link is `https://raw.githubusercontent.com/tomythanks/new/<SHA>/videos/<slug>/<slug>-short.mp4`.
2. **YouTube** through Zernio, as `tools/ZERNIO.md` in that repo says. Title up to 100 characters ending in #shorts, a free POH product that fits the story in the description, category 22, not made for kids, `containsSyntheticMedia: true`. List that day's posts first. Usual slot: 18:00 UTC (1 PM Eastern).
3. **Pinterest, Substack, Bluesky** through Buffer: `upload_asset` once with the video link, then one `customScheduled` post each, 30 minutes apart after YouTube. The free plan holds 10 scheduled posts per channel: count first, and save what does not fit as a draft.
   - Pinterest: the board that matches the theme (grown children = "Prayers for My Adult Children"), keyword title, `url` = the free Gumroad product.
   - Substack: a short Note ending in a question, with the product link.
   - Bluesky: under 300 characters, with the product link and one hashtag.
   - `thumbnailOffset` = the most emotional frame, in ms. Say on each that the story is fictional, with AI pictures and voice.
4. Check each saved post, then give Tomy one list: channel, Vietnam time.
