# POH value Shorts: runbook for Claude Code

Specs are finished: script, KJV marks, titles, descriptions, dates. Do not rewrite them, except to fix a real error. KJV text always comes from kjv/*.json.

## Setup, once
`python3 make.py setup` then `python3 make.py check` (must say OK for all 22).

## For each video, in the order of `youtube` dates (python3 make.py list)
1. Product PDF. `product.pdf_repo` set: take it from the repo tomythanks/new. Otherwise search Google Drive for `product.pdf_search` (folder "POH Gumroad Files" 1KIyJ9dDYkcPBU2nCEdUd4HqwrZMd3iUZ) and check that page 1 shows the right product. Not found: skip this video, note it, go on.
2. Look at the PDF pages. `product.pages` was guessed when the PDF was not at hand: change it to the 3 to 6 best looking real pages, cover first.
3. Open product.url. If it is not live or the price differs from product.price, skip the video and report it.
4. `python3 make.py prep VXX file.pdf`. "!! check line" means the voice does not match the text: reword that line lightly.
5. Popup only: write specs/VXX.scenes.js from the scene descriptions (POPUP-GUIDE.md). V12 is already written.
6. `python3 make.py stills VXX`, LOOK at work/VXX/sheet.jpg. Fix the spec and run prep again (highlight) or the scenes file and stills again (popup).
7. `python3 make.py render VXX` (highlight 2 min, popup 4 to 5 min). LOOK at out/VXX/final.jpg.
8. Host: copy the mp4 and cover to videos/<slug>/ in tomythanks/new, push to main, link = https://raw.githubusercontent.com/tomythanks/new/<COMMIT SHA>/videos/<slug>/<file>.
9. Schedule on Zernio with out/VXX/post.json (below). Read each post back.
10. Add a line to PROGRESS.md: id, commit, Zernio post ids, times. Read this file first when you resume; never redo a finished video.

## Posting
Tool names and the exact request for Zernio v2 (and v1): `tools/ZERNIO.md`.
- YouTube (account 6b2230bf4f53adde94e0cc77): time = schedule.youtube (UTC). Title yt_title, description yt_description, first comment first_comment if Zernio supports it, public, not made for kids, custom cover if supported.
- Pinterest (account 6b222fe4e4987315ae23b777): time = schedule.pinterest (UTC). pin_title, pin_desc, pin_link, board_id, cover image.
- FIRST list the scheduled and published posts. Same title or same file already there: do not post again. If that day already has 2 Shorts, use the next free day at the same hour.
- A date already past: use the next free day. V12, V13, V14, V15 must not move past January 3, 2027.

## Quality gate, every video
- [ ] The first frame makes sense with the sound off.
- [ ] KJV words on screen match kjv/*.json. No em dashes. No invented claims.
- [ ] Highlights sit on the right words when they are spoken; nothing important is hidden behind the caption or the name card.
- [ ] Product pages are real and belong to this product.
- [ ] Under 25 MB, 1080x1920, h264 and aac.
