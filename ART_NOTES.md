# New art — handoff

Nothing existing was overwritten. `bridge_full.png`, `bridge_full_v2.png`, `field.jpg`,
`jumis_stalk.png`, `cat_walk.png` and `item_bread.png` are all still on disk, so every
change below is a one-line revert.

| File | Size | Purpose |
|---|---|---|
| `field_cut.jpg` | 1920×1080, 617 KB | Second background for the Jumis scene — the field after the swing |
| `jumis_bound.png` | 562×420 | The double ear bent down and tied — the visible result of the tithe |
| `bridge_full_v3.png` | 755×420, 241 KB | The good bridge, flat with a footing at each end |
| `cat_walk_sheet.png` | 1200×450, 669 KB | Twelve-frame walk cycle, 4×3, 300×150 a frame |
| `item_bread_good.png` | 348×252, 174 KB | The loaf from a good year: tall, dark rye |
| `item_bread_poor.png` | 277×252, 84 KB | The loaf from a stripped field: flat, pale, grey |

All are in the same 19th-century realist oil register as the existing paintings, and all
are original images — not copies of any particular work.

`cat_walk_sheet.png` is the only one that is reproducible from source: run
`python3 tools/build_catsheet.py` and it rebuilds byte-for-byte from
`tools/src/catwalk.mp4`. The other files are one-off generations.

---

## `field_cut.jpg`

Built to cross-fade with `field.jpg`, so it is aligned to it rather than merely similar:

- **Horizon is on the same row** — y = 399 in both. That is what makes the dissolve read as
  the rye going down rather than the camera moving.
- **White-balanced off `field.jpg`'s sky.** The sky band means match to within one level per
  channel, so the light does not appear to change during the fade.
- **The land is deliberately paler and greyer** than the standing rye (that is the point),
  but pulled 45% back toward the reference's hue balance, luminance-preserving, so the
  stubble stays in the same palette family.
- **The foreground is the original painting.** The lichen boulder the `HINT_STONE` hotspot
  sits on (872, 906), the sickle in the stubble, and the ditch grass are composited
  straight out of `field.jpg` under a feathered mask, so they do not move, shift colour, or
  pop during the fade. Everything above and to the right of them is the new cut field.

### Wiring it

```ts
// BootScene.preload
this.load.image('bg-field-cut', 'field_cut.jpg');
```

In `JumisScene.create`, add the cut field as a second image inside the painting group at
alpha 0, directly above the background:

```ts
const cutBg = painting.add(
  this.add.image(Layout.width / 2, Layout.height / 2, 'bg-field-cut')
    .setDisplaySize(Layout.width, Layout.height)
    .setAlpha(0),
);
```

Then in `cut()`, after the existing `cameras.main.flash`, cross-fade it up over ~900 ms with
`Sine.easeInOut`, and drop the wind at the same time — a cut field that is still rippling is
the tell.

**One ordering note:** `Painting.add` appends to the container and depth has no effect
inside a group, so add `cutBg` immediately after constructing the `Painting` and *before*
the stalk, or the cut field will draw over the double ear.

---

## `jumis_bound.png`

The `leave` outcome is currently the only choice with no visual consequence at all. This is
the tithe as the old women actually left it: bent to the ground and tied with a twist of
straw.

Verified in place on `field_cut.jpg` at:

```ts
{ x: 1596, y: 655, h: 190, tint: 0xcdbf9b }   // same x as TRUE_STALK, same tint as the stalk
```

Show it only on `pick === 'leave'`, fading up with the cut field. For `all` and `take` the
stalk should simply go — angle it over and fade it out, and nothing replaces it.

---

## `cat_walk_sheet.png`

The static cat is gone. This is a real twelve-frame walk cycle, cut from an
image-to-video take made from `cat_walk.png`, so it is the same animal with the same
markings — it just has legs now.

Laid out 4 across, 3 down; 300×150 a frame; frames read left to right, then down. Loaded
with `load.spritesheet`, not `load.image` — see `GAME_SHEETS` in `scenes/assets.ts`.

Three things were solved rather than eyeballed, and all three are in the build script:

- **Which twelve frames.** The take is six seconds at 24 fps, sampled to 47 frames at 8.
  Scoring every candidate loop by how closely its two ends match puts the cleanest stride
  at frames 15–26, where the seam is about half as big a step as an ordinary frame change.
- **Registration.** Every frame sits on one canvas with one ground line and one horizontal
  centre. The footage also drifts right at 2.4 px a frame; that trend is removed, because
  a drift which resets at the loop point is a shunt backwards you can see. The residual
  sway is real animation and is kept.
- **The white fringe.** The source is a cat on white paper. A flood fill marks the
  anti-aliased edge pixels as cat, and their colour is half paper — left opaque they draw
  a pale outline round the animal, which over the bog is the first thing the eye lands on.
  The blend is solved instead (`observed = a·fur + (1−a)·white`, fur from the nearest
  interior pixel), so the edge carries fur colour and the softness lives in the alpha.

### Frame rate and crossing time are one decision

This is the part worth reading before touching `CAT_PATH`.

In the sheet the cat walks on the spot, so a planted paw slides backwards through the
frame — measured at **13.5 px per frame** in a 300 px frame, consistent across the whole
cycle. That is the speed the cat is actually travelling. Scale it to how big the cat is
drawn and integrate along its path and the crossing comes to **50.6 frames of animation**.

So the frame rate fixes the crossing time and the crossing time fixes the frame rate. Pick
either one freely and the paws slide by the error. `CAT_WALK_FPS = 16` (1.33 cycles a
second, which is a cat walking) gives 3168 ms, and `VelnsScene` computes that duration
rather than storing it.

Two smaller consequences:

- The tween is **linear**, not `Sine.easeInOut`. The legs run at a fixed rate, so easing
  the ground speed is skating, and a cat that reaches the planks is already walking.
- The cat is drawn a fifth smaller at the far bank, so it covers a fifth less screen
  distance per step. `CAT_CROSSING.pace` maps time onto the path so that happens; without
  it the paws slide by 20% over the second half. Verified in the running game: ground
  distance and leg distance agree to 0.2% across the whole crossing.

The artificial bob is gone. The rise and fall of the body is in the frames, pinned to a
shared ground line.

## `bridge_full_v3.png`

My review said to re-render this at a *shallower* angle. Looking at `village.jpg`
properly, that was wrong — the village is a high three-quarter view looking down on the
roofs, and a side-on elevation would have stood up like a cardboard cutout. v2 fixed the
camera but was a free-standing bridge whose deck hung in mid-air over the path.

v3 is a flat deck with a stone footing at each END, which is what lets it read as built:

```ts
bridge: {
  good: {
    key: 'bridge-good',
    x: 1448, y: 668, h: 185,
    ox: 0.204, oy: 0.754,   // pinned by the NEAR footing, not bottom-centre
    angle: 12,
  },
  poor: { key: 'bridge-poor', x: 1575, y: 690, h: 85 },   // unchanged
}
```

`ox`/`oy` are new in `villageArt.ts` and exist for this sprite. It is pinned by its near
footing — measured at (0.204, 0.754) of the texture — set down on the village-side bank,
and rotated 12° so the far footing comes down on the path-side bank rather than out over
the water.

Two things to know before changing those numbers:

- The sprite is drawn at a steeper three-quarter angle (about 26°) than the crossing
  painted into `village.jpg` (about 5°), so **no single rotation puts both footings exactly
  on the painted plank ends.** 12° with a deck this long is the setting where both stones
  are unambiguously on ground and the span still reads flat. Four placements were
  composited at the exact Phaser transform before picking this one.
- The derelict planks are **painted into the background**, not a sprite, so they cannot be
  removed. The good bridge is built over them and a few old boards stay visible under the
  right-hand half of the deck. It reads as a proper bridge laid over the old ford. If you
  ever want them gone it needs a small inpainted patch drawn under the bridge, not a
  placement change.

---

## `item_bread_good.png` / `item_bread_poor.png`

The loaf used to be one picture regardless of how the field went, so the player could not
tell which card they were holding until the Devil told them. Now there are two, and
`core/itemArt.ts` picks between them off `state.jumis`:

```ts
textureFor('bread')   // 'item-bread-good' | 'item-bread-poor'
```

It lives in its own module because `state.ts` imports the bag, so `inventory.ts` cannot
import the state back without a cycle. All five draw sites in `Bag.ts` go through it, and
`ITEMS.bread.texture` now falls back to the poor loaf so a pre-resolution draw cannot show
a missing-texture box.

They differ in **silhouette first**: a tall dark dome against a flat pale slab, which is
what survives being drawn at 68 px in the bag. Sizes are deliberate. The bag scales items
by their larger dimension and the ghost by height, so the poor loaf's canvas keeps
transparent padding above and below the bread — that is what makes it draw smaller in the
ghost while staying centred in the tray slot. Trim that padding and the poor loaf starts
drawing *bigger* than the good one.

## The sheaves on the granary

`sheaf_a.png` / `sheaf_b.png`, Flux 2 Pro through Picsart, keyed with `picsart-sod-v8-2`,
trimmed to their alpha box and scaled to a 420-high canvas like everything else here.

Two things were learnt making them. The first attempts were prompted as a sheaf "isolated on
a plain white background", and every one came with a painted cast shadow, which the keyer
read as part of the subject and left behind as a grey veil down one side. Asking for the
object **floating**, with "no shadow, no ground plane, no surface, no reflection" in both the
prompt and the negative prompt, is what produced a cutout with nothing to clean up.

The second is that they are tinted `0xe4e0d6` in `villageArt.ts` rather than the `BLEND`
(`0xd9d5cc`) the buildings take. Straw catches what light there is; at the buildings' tint a
sheaf on that dark ground read as a bush.

Positions are in `SHEAVES` in `scenes/villageArt.ts`, measured against the granary — it
stands 235 tall on the old foundation, so a sheaf at that depth is a little under half of
it. They stand on the open ground in front of the foundation rather than against the wall:
tucked against the granary they were half in its shadow and unreadable at phone scale.

## Portraits, the hat and the codex vignettes (22 Sept)

**Portraits.** Picsart's generator only takes a reference image by public URL, so Anna's
portrait is generated from a description of `elder.png` rather than from the sprite. At the
size she stands in the yard (about 100px) the two cannot be compared, and the portrait is
where her face actually is. The Devil's portrait is the opposite case: `velns.png` is large
enough that a head-and-shoulders crop, upscaled, holds up at portrait size — so it *is* the
sprite, and cannot disagree with it. His eye positions (texture px, 480x640) are `(209,229)`
and `(294,193)`; the blink and the glint in `ui/Portrait.ts` are placed on them.

**Codex vignettes.** Prompted as "sepia ink etching vignette for a 19th-century folklore
book, fine hatched pen lines only, on plain white paper". One came back with a coloured cat;
it does not matter, because every vignette is converted to a single ink colour
(`#48301a`) with alpha taken from darkness, so they sit on the book's parchment like printed
ink rather than like pictures pasted onto it. The oval feather is applied at the same time.

## Still needs commissioning

The audio is done — twelve one-shots and three ambient beds are in and wired; see
`AUDIO_NOTES.md`. What is left of that gap is **the Devil's laugh**, which wants a
performer rather than a library clip or a generated take. There is no cue slot for it yet.

## Rebuilding

```
python3 tools/build_catsheet.py     # cat_walk_sheet.png from tools/src/catwalk.mp4
```

The other files here were one-off generations and have no build step. If `cat_walk.png`
is ever recoloured, re-run the script — it colour-matches the sheet to that file, so the
two cannot drift apart.

## The «how it works» engraving (18 Oct 2026)

`primer_stone.png`: the village stone with two rye sheaves and the cottages behind, for the
card before the opening. Seedream 5.0 Lite, prompted the same way as the codex vignettes;
master in `art-src/primer_stone_raw.jpg`. Converted to one ink colour (`#48301a`) with alpha
from darkness and an oval feather by `tools/ink_vignette.ps1` (the Windows twin of the codex
step), so it can sit on the paper disc the cards draw under ink art.

## Still to paint: the Apjumības table (asked for 24 Oct 2026, for after 18 Nov)

Chapter one now ends on a short harvest-home feast in Anna's house, before the
tally at the stone: the wreath of ears on her head, the double ear over the
table (or the empty beam where it is not), the player sitting beside Ilze or
Krišs — or beside Anna, being talked at.

**For 18 Nov it has no painting.** It plays over `village.jpg` at dusk with a
vignette and one pool of lamplight drawn in `OutroScene.lampLight()` — the
edges darkened, a warm `fx-blob` where the table would be. It reads as a
doorway in the evening, which is as much as a village exterior can be made to
say, and the words carry the rest.

**What to commission from Anda.** One interior, the same hand and palette as
`village.jpg`: a low room by splinter-light, a long table with people at it
seen from the player's own end, the oven and its shelf on one side, and a beam
over the table with room on it for one double ear. The ear itself, the loaf on
the shelf and the faces should be paintable as separate pieces, the way the
granary and the bridge are, so the scene can set them per run:

- the ear over the beam — present only when the player carried Jumis home
- the loaf on the shelf — two versions, tall and golden, flat and heavy
  (`item-bread-good` / `item-bread-poor` are standing in for these now)
- Ilze and Krišs at the near end of the table, as the courting ribbon allows

Group `village` in `scenes/assets.ts` when it arrives; `SCENE_NEEDS.Outro`
already waits for that group.

---

## Chapter 2 sample — placeholder paintings (Dec 2026)

Two backgrounds for the «Veļu laiks» sample (title screen → «2. nodaļa · paraugs», or
`?nodala=2`). **Placeholders only**, made with Seedream 5.0 Lite through Picsart, and said
to be so on screen. Anda Viška paints the real ones; the hotspot positions at the top of
`RijaScene.ts` and `MielastsScene.ts` must be re-measured when hers go in.

| File | Source | Scene |
|---|---|---|
| `public/art/ch2_rija.jpg` | `art-src/ch2/rija_placeholder.jpg` (2560×1440) | Heating the rija |
| `public/art/ch2_velu_galds.jpg` | `art-src/ch2/velu_galds_placeholder.jpg` (2560×1440) | The feast of the dead |

What is wrong in them, for the brief to Anda (check against the Open-Air Museum's Zemgale
farmstead, not against these):

- **The rija oven has a stovepipe.** A Zemgale rija of the 1860s is a smoke barn: the oven
  (rijas krāsns) has no chimney and the smoke goes up through the drying room. The oven
  also reads as a bread oven. The rooster in the doorway is fine.
- **The table scene is too tidy and too lit.** The art bible wants one warm key light (the
  splinter) and everything clickable in the brightest 20%. The cracked mug and the pipe sit
  near the dark edge here.
- **The chair** is a generic ladder-back; benches are right for the period, one chair pulled
  out is the plan's trace of the dead.
- **Spoons stand upright in the bowls, and there is bread and a beer jug.** Those come from
  Latin Jesuit reports from Latgale (Šmits 32517, 1598; 32518, 1606), which the sample no
  longer shows (mock jury round 2, Dec 2026). The table should hold the Vecumnieki food
  instead: pies and porridge with meat (32542), spoons lying, no candles.
- The six objects are all there and readable: pipe, spindle, child's spoon, brass button,
  red ribbon, cracked mug. Keep them that readable at phone size.

Prompts used (negative prompt for both: people, faces, ghosts, skulls, text, watermark,
modern objects, electric light, symbols on walls, swastika, fantasy, cartoon):

> 19th-century realist oil painting, interior of a Latvian Zemgale threshing barn (rija) in
> the 1860s on a cold autumn evening. Dark log walls blackened by smoke, a large low
> clay-and-fieldstone drying oven on the left with a small fire glowing in its mouth, rye
> sheaves hung on poles under the smoky roof beams, an earthen threshing floor, a wooden
> flail leaning on the wall, an open plank door on the right showing grey-violet dusk mist
> outside, a red rooster standing on the door threshold. One warm key light from the oven
> mouth, everything else cool grey-violet. Soft fill, limited visible brushwork, painterly,
> wide establishing view, no people.

> 19th-century realist oil painting, interior of a Latvian Zemgale farmhouse living room
> (istaba) in the 1860s at night, seen straight on across a long scrubbed wooden table. The
> table is laid for six absent guests: six wooden bowls with porridge and meat, a round loaf
> of dark rye bread, a jug of beer, wooden spoons standing upright in the bowls. Beside each
> bowl one small personal object, spaced evenly left to right: a clay tobacco pipe, a wooden
> spindle with wool, a tiny child's wooden spoon, a single brass military coat button, a
> faded red ribbon, a cracked clay mug. Empty wooden benches, one chair pulled out. The only
> light is a burning pine splinter (skals) in an iron holder at the end of the table, warm
> orange key light falling off into deep grey-violet darkness, log walls, small window with
> blue night. Quiet, solemn, soft fill, limited visible brushwork, no people.

## Checked against Latvian sources (19 Dec 2026)

Chapter one's look was compared with Latvian sources: museum records in the joint
catalogue (nmkk.lv, cited by inventory number), Grīnbergs 2012 on the cult stones of
Zemgale, the Alšvanga costume page. The research table is in the project files
(`senciems/visual-refs/ch1-visual-refs.md`, 25 rows). What players see of it is the section
«Kā ciems izskatās» on `/avoti/`, from `src/content/izskats.ts`: four labels, «Atbilst
avotam», «Daļēji pārbaudīts», «Jāapstiprina», «Bez avota». Keep that file and this list in
step when a picture changes.

One correction to the research table: it reads the footwear of Ilze and both reapers as
clogs or low shoes. At full size they are pastalas over leg wraps with cords, which is what
the drawings show. Only Krišs was wrong.

### Changed

| Picture | Was | Now | How |
|---|---|---|---|
| `kriss.png` | tall dark boots | pastalas, linen leg wraps, crossed cords | Picsart Image Edit; only the lower legs taken, `tools/kriss_pastalas.py`. Old: `art-src/kriss_boots.png` |
| `bg/village.jpg` | stone with a spiral top and interlace | plain lichened boulder, same place and size | Ideogram 4.5 Precise Edit through Picsart; the rest of the painting is pixel-identical. Old: `bg/village_carved.jpg` |
| `bg/title.jpg` | cut lines and star signs on the stone's face | plain granite | no generation: `tools/plain_stone.py`. Old: `bg/title_engraved.jpg` |
| `primer_stone.png` | carved spiral | plain face with three small hollows | Ideogram 4.5 Precise Edit, then the ink-vignette step. Old: `primer_stone_spiral_raw.jpg` |
| `par/img/kalns-*.webp` | the old title painting | resized from the new one | Pillow |

The raw candidates, kept and rejected, are in `art-src/picsart-2026-12-19/`.

### Still to redraw (fix list)

1. **Sheaves** (`sheaf_a.png`, `sheaf_b.png`): fat, short ears that read as wheat or barley.
   Rye: stalks about twice as long for the same girth, slim ears 10–15 cm that nod, long
   fine awns, bound with a twisted band of its own straw, not twine. Two Picsart edits were
   tried and rejected (`picsart-2026-12-19/sheaf_*.png`: more wheat-like, and not in the
   painted hand). Needs a fresh generation from a rye photograph or a painted one. The medal
   LNVM CVVM 122359 is the period picture of a sheaf with a sickle.
2. **Annas māte's shawl** (`elder.png`, `portrait_anna.png`): dark green, where the drawings
   LNVM CVVM 244265 and 244216 show a half-coat or a white villaine with dark end bands and a
   brooch. **Wait** for the answer to the question sent to specialists on 19 Dec before
   repainting; «Avoti» shows it as «Jāapstiprina». Her low dark shoes can get pastala cords in
   the same pass.
3. **The reaper woman's skirt** (`player_woman.jpg`, `walk_woman.png`): grey with fine stripes;
   the drawings show plain dark or light-blue skirts, but they give no region, and Zemgale
   skirts need checking in Rozenberga 2003 before anything is repainted. A recolour of the
   walk sheet by value was tried and looked patched. Changing it properly means a new still
   and a new walking take (`tools/build_walksheet.py`).
4. **Krišs's coat**: hangs open with no hooks; N4 and the Alšvanga page have it gathered at
   the waist and closed with hooks. Low priority. His new legs are a cleaner hand than the
   rest of him; fine at the size he is drawn, worth a repaint if he is ever shown large.
5. **Ilze**: no change now. A narrow vainadziņš and a pale villaine are what LNVM CVVM 244212
   shows for a young woman; her woven band is listed as the game's choice.
6. **Stone enclosure in the square** (`village.jpg`, left of centre): nobody knows what it is.
   Paint it out or give it a use.
7. **Loaf and bag** (`item_bread_*.png`, `item_bag.png`): both look modern; no source found for
   either yet, so nothing to repaint towards.
8. **Screenshots that still show the carved stone**: `public/par/img/ciems-*.webp` (a game
   screenshot) and both `og.jpg` (faintly). Retake after the next deploy.
9. **Provenance** of `field.jpg` and `bog.jpg` is still open (CREDITS.md).
