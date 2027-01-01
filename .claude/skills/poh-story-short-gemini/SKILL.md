---
name: poh-story-short-gemini
description: Path of the Heart story Short with faces (Ruth) built from images Tomy makes by hand in the Gemini app, from script, prompts, then moving 9:16 video. Use when Tomy will make or has sent Gemini images.
---

# POH story Short, Gemini images (the version Tomy prefers)

A 55 to 70 second emotional story with clear faces, a KJV verse and a soft link to a POH product. Tomy makes the stills by hand in the Gemini app; code does the voice, camera, rain and snow, card text, music, captions and edit.

Use `poh-story-short-code` instead when Tomy does not want to make images by hand. Write to Tomy in Vietnamese. Everything in the video is English.

## Rules
- Audience: US Christian women 45 to 65. Simple, warm words.
- KJV word for word, checked this session (KJV text files: `tools/value-shorts-kit/kjv/` in the same repo). Never depict Jesus. No prosperity promises, no fear bait, no em dashes.
- No selling in the voiceover. The product fits the story.
- Borrow only the structure of a reference video, never its lines, characters or symbols.
- Free only: no paid API, no credits, unless Tomy approves the spend.
- Characters have visible faces and real emotion. Tomy rejected silhouettes and drawn shapes as ugly.

## Kit
Everything is in the public repo `tomythanks/new`, branch `main`, folder `tools/poh-story-short-kit/`. Fetch it without asking Tomy for files or access:
```bash
curl -sSfL --retry 6 --retry-delay 5 https://raw.githubusercontent.com/tomythanks/new/main/tools/poh-story-short-kit/get.sh -o /tmp/get.sh && bash /tmp/get.sh ~/film && cd ~/film && bash setup.sh
```
If curl answers 429, run this instead: `git clone --depth 1 --filter=blob:none --sparse https://github.com/tomythanks/new ~/kitrepo && git -C ~/kitrepo sparse-checkout set tools/poh-story-short-kit && cp -r ~/kitrepo/tools/poh-story-short-kit ~/film`. Do not rebuild the kit from memory.

- `film.py` (run it with no argument for the commands), `examples/with-images.json` (the finished film "The Name on the Card").
- `library/`: Ruth's 15s moving clip, 9 earlier stills, `ruth-reference.jpg` (the face reference to attach in Gemini).

## Steps
1. **Script, then stop for Tomy's OK:** about 25 short lines, 130 to 160 words. Shape: a concrete hook in the first 3 seconds; an ache the viewer knows; a small faithful act; the verse on a card; time passing; a turn (knock, letter, call); the object reveals the love; then speak to the viewer without promising an outcome; last line asks them to send it to someone. The last picture leads back into the first.
2. **Prompts.** One per scene, 8 to 10 in total, in a doc with a code block each. Reuse a library still where it fits. Every prompt has:
   - "Use the attached image as the exact reference for this woman: same face, silver hair in a low bun, round gold glasses, sage green cardigan, cream blouse, small wooden cross necklace."
   - "High-end 3D animated feature film still." then the action, the exact facial expression, the light and the season.
   - "her face in the upper half", plain lower quarter (captions sit there), "Vertical 9:16. Five fingers on each hand. No text, no logo."
   - Cards and letters must be completely blank: code prints the words, so the verse is never misspelled.

   Tell Tomy: same Gemini chat for all images, attach the reference, download at original size, send them numbered. If short on free tries, do the reunion, the reveal, the mother's look and the look into the camera first.
3. **Match images to scenes by looking at each one against its prompt**, not by the order they arrive. For a missing scene use a closer crop of another still, a library image or a 3D scene; do not wait.
4. **Write `film.json`**, starting from the example. Put new stills in `img/`.
   - Times: `"8"` = start of line 8, `"8.3"` = its third word, `"8e"` = its end, each with an optional `+0.5` or `-0.2`.
   - Shot types: `image`, `card` (prints the card text on a blank card; `quad` = its four corners in image pixels, clockwise from top left; `"verse": true` lights the words as they are spoken), `clip`, `scene` (3D: door, phone, win, blank, name, worn, card, verse).
   - `from` and `to` = [centre x, centre y, zoom]. Keep faces in the upper half. Zoom at least 1.14 with centre y about .44 gives a clean portrait frame and room to move.
   - Options: `rain` or `snow` (polygon of the window, 0 to 1), `grade`, `flicker`, `par` (depth shift, minus reverses it).
   - `gap` = silence after a line. Give the emotional peak 2 to 3 seconds without words.
   - `turn` = where the music lifts. `verse_lines` must match `card.lines`.
   - Shots last 1 to 5 seconds. Keep text on a card clear of the captions.
5. **Build.**
```bash
python3 film.py voice && python3 film.py check && python3 film.py prep
python3 film.py scenes      # only if 3D shots need new frames; first run: bash setup.sh 3d
python3 film.py stills      # look at work/sheet.jpg and fix before rendering
python3 film.py render && python3 film.py mix && python3 film.py join out.mp4
```
   Run independent steps at the same time. Rendering takes about 2 to 3 minutes. After a fix, render only that shot: `python3 film.py render 7`. Door and window frames come ready; delete any other `r/<scene>_*.png` when the card text changes.
6. **Check** `work/sheet.jpg` and `work/final.jpg`: right face and expression for each line, hands, captions not covering a face or the verse, no specks on skin. Loudness near -15 LUFS, peak below -1 dB.
7. **Show Tomy the MP4.** Say honestly that the stills move by camera only, that you could not hear the audio, and which seconds to listen to.

## Posting: once Tomy approves a video, post it to every channel, without asking again
1. In `tomythanks/new`, add `videos/<slug>/<slug>-short.mp4` and `<slug>-cover.jpg`, commit to `main`, take the commit SHA. The video link is `https://raw.githubusercontent.com/tomythanks/new/<SHA>/videos/<slug>/<slug>-short.mp4`.
2. **YouTube** through Zernio, as `tools/ZERNIO.md` in that repo says. Title up to 100 characters ending in #shorts, a free POH product that fits the story in the description, category 22, not made for kids, `containsSyntheticMedia: true`. List that day's posts first. Usual slot: 18:00 UTC (1 PM Eastern).
3. **Pinterest, Substack, Bluesky** through Buffer: `upload_asset` once with the video link, then one `customScheduled` post each, 30 minutes apart after YouTube. The free plan holds 10 scheduled posts per channel: count first, and save what does not fit as a draft.
   - Pinterest: the board that matches the theme (grown children = "Prayers for My Adult Children"), keyword title, `url` = the free Gumroad product.
   - Substack: a short Note ending in a question, with the product link.
   - Bluesky: under 300 characters, with the product link and one hashtag.
   - `thumbnailOffset` = the most emotional frame, in ms. Say on each that the story is fictional, with AI pictures and voice.
4. Check each saved post, then give Tomy one list: channel, Vietnam time.
