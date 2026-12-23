# Writing specs/VXX.scenes.js (paper pop-up book)

Two complete, rendered examples: `specs/V12.scenes.js` (newest, 8 scenes) and `examples/scenes_start_with_how_you_feel.js` (7 scenes). Read both once, then copy their patterns. Never edit lib/.

- One `spread(name, backPage, groundColour, add => {...})` per entry in `spec.scenes`, same order. Recap and CTA spreads are added by the engine.
- `add(depth, object, x, delay, anim)`: depth 0 = back wall, 3.3 = front edge. x from -2.2 to 2.2. y: 0 = page, about 4.2 = top of the wall. delay 0 to .5 s. `anim(object, t)`: t is video time in seconds; set absolute values, never `+=`.
- `cue(line, 'word', n)` = the second when the n-th "word" of that voice line is spoken. Line 0 is the hook. Every scene needs ONE clear action on a cue word (stone rolls, water opens, stars appear). Start it 0.3 to 1.0 s before the word.
- Pieces: `ext(shp([[x,y]..]),colour,thick)`, `rect circ ridge waveS cypress olive leafy flower rays cloud star card sign`, `at(obj,x,y,z,rot,scale)`, `G(...)` groups, `glow(colour,opacity)` for light, `io(x)` smooth 0..1, `back(x)` pop. Back pages: `page(bands(...),base)` or `page((x,W,H)=>{canvas},base)`.
- THE NAME CARD COVERS everything below about y 1.1 in the middle (x -1.8 to 1.8). Lift the main object so it sits at y 1.0 to 3.2, on a hill or a block.
- Layers: back .2 to 1.0 hills and sky, 1.2 to 2.3 the main object, 2.6 to 3.1 small plants. 6 to 12 pieces a scene. Neighbour scenes change colour family (day, night, sunset, sea).
- Main object at least 45% of the page width. Colours a little lighter in front, darker behind.
- No people, no faces, no Jesus figure, no baby figure. Objects tell the story. No blood, no weapons in use.
- Check: `python3 make.py stills VXX` (10 s) then LOOK at work/VXX/sheet.jpg. Add times to see an action: `stills VXX 11.2 11.8 12.4`. Fix, repeat, usually 2 or 3 rounds, then render once.
- A scene shorter than 2.4 s feels rushed: add 3 to 6 words to that beat in the spec (`say` and `show` need the same number of `|` parts), run `check`, `prep`, `stills` again.
