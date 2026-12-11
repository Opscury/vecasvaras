import { track } from '../core/track';
import Phaser from 'phaser';
import { velns, opening, reckoning, items, type OpeningRiddle } from '../content/script';
import { state } from '../core/state';
import {
  NIGHT,
  catLost,
  devilGone,
  jugLine,
  loafFrom,
  velnsMisses,
  velnsOutcome,
  type Loaf,
  type VelnsMiss,
  type VelnsPick,
} from '../core/rules';
import { joinLoc, type Loc } from '../core/i18n';
import { lore } from '../core/lore';
import { Narration, type Choice } from '../ui/Narration';
import { Hotspot } from '../ui/Hotspot';
import { Chrome } from '../ui/Chrome';
import { Holdings } from '../ui/Holdings';
import { DainaCard } from '../ui/DainaCard';
import { Reckoning } from '../ui/Reckoning';
import { showBeing, showBelief } from '../ui/Primer';
import { Atmosphere } from '../fx/Atmosphere';
import { Bag } from '../ui/Bag';
import { bag } from '../core/inventory';
import { Painting } from '../ui/Painting';
import { Prompt } from '../ui/Prompt';
import { Portrait } from '../ui/Portrait';
import { Layout } from '../core/theme';
import { fadeIn, goTo } from './transition';
import { CAT_PAW_SLIDE, CAT_WALK_ANIM, CAT_WALK_FPS, defineAnims } from './assets';
import { audio } from '../core/audio';
import { textureFor } from '../core/itemArt';
import { attachWind, type WindPipeline } from '../fx/WindPipeline';
import { makeBlob, makePlank } from '../fx/textures';
import { MODAL, keysOf } from '../ui/keys';

/**
 * Encounter two — the folk-tale Devil at the bog crossing.
 *
 * The mood is the inverse of the field: dusk, cold, and a negotiation instead
 * of a harvest. Four beats:
 *
 *   WADE     one tap and you walk out along the causeway. A light over the
 *            moss offers a quicker way, and follows the belief: it is a lie.
 *            The cat, if you brought it, goes first.
 *   RIDDLE   a fair question. Get it wrong and he offers a second, harder one
 *            — he is bored and wants to keep playing. Get it right and you may
 *            ask him one back, which rattles him into working faster.
 *   NIGHT    once the terms are spoken he starts laying planks, and the sky
 *            starts, slowly, to grey. Whatever you give him ends the night.
 *   BARGAIN  "the first living thing to cross is mine." The cat always works,
 *            and never comes home. The loaf works when it was baked from a
 *            field that kept its share — and a loaf with Jumis in it sends him
 *            off the bog for the year. Let the cocks crow with nothing paid and
 *            the unpaid bridge sinks by morning.
 *
 * Nothing here sends him away for good. However the night ended, the last
 * thing he does is name the jug of beer he is owed at Jāņi (`velns.jug`,
 * picked by `jugLine`) and book it against the save — which is how a comic
 * rogue gets to walk back on in a later chapter and collect.
 *
 * The first encounter is not a separate level; it is the loaf you argue with
 * here.
 */
const VELNS_POS = { x: 1330, y: 700 } as const;

/**
 * The causeway out, read off bog.jpg: the painted boards from the near bank
 * towards him. It used to be three planks to be stepped on in the right order,
 * with two moss hummocks that dropped you back on the bank. Playtesting found
 * that a chore rather than a puzzle, so the walk is one tap now. The tap area
 * covers the boards all the way to the far end: told to walk out along it,
 * players tap where they want to get to, and the far planks only said
 * "Black water."
 */
const CAUSEWAY = { x: 1040, y: 745, w: 500, h: 630 } as const;
/** The two moss hummocks, where the bog lights hang. */
const HUMMOCKS: readonly { x: number; y: number }[] = [
  { x: 470, y: 620 },
  { x: 1500, y: 800 },
];

/** Same cooling as the Devil, so everything set into the bog is in its light. */
const BOG_TINT = 0xa8b0b8;

/**
 * Where the cat waits, beside each plank that holds, and on the bank before
 * the first. Heights shrink with depth, read off the painted boards.
 */
const CAT_BANK = { x: 760, y: 1062, h: 150 };
const CAT_SPOTS = [
  { x: 968, y: 934, h: 132 },
  { x: 1004, y: 762, h: 106 },
  { x: 1104, y: 612, h: 84 },
];
/** Height of one frame of the cat sheet, which the drawn heights scale against. */
const CAT_FRAME_H = 150;

/**
 * The bridge he lays, one plank at a time, from the end of the causeway up to
 * the far bank — along the line of the painted boards.
 */
const BRIDGE = Array.from({ length: NIGHT.planks }, (_, i) => {
  const t = (i + 0.5) / NIGHT.planks;
  return { x: 1150 - 290 * t, y: 600 - 175 * t, w: 152 - 72 * t };
});
/** Where a player stepping onto the new bridge would put a foot. */
const BRIDGE_SPOT = { x: 1000, y: 515, w: 340, h: 210 } as const;

/** The loaf's throw: from the end of the causeway to the far end of the new bridge. */
const THROW = { from: { x: 1150, y: 640 }, to: { x: 890, y: 446 }, peak: 150, ms: 950 };

/** The cat's crossing, along the new bridge and away. */
const CAT_CROSS = { from: { x: 1128, y: 604, h: 86 }, to: { x: 862, y: 432, h: 50 } };

type Phase = 'arrive' | 'wade' | 'talk' | 'night' | 'resolved';

/**
 * The Devil's cutout came with a hummock of bright daylight-green moss under
 * him. The bog's moss is russet, and at night — with the narration panel down
 * and nothing dimming him — that green patch gave the whole figure away as
 * pasted in. This recolours the green in the lower part of the sprite towards
 * the painting's own rust, once, into a texture of its own.
 */
function bogMossDevil(scene: Phaser.Scene): string {
  const key = 'velns-bog';
  if (scene.textures.exists(key)) return key;
  const src = scene.textures.get('velns').getSourceImage() as HTMLImageElement;
  const w = src.width;
  const h = src.height;
  const tex = scene.textures.createCanvas(key, w, h);
  if (!tex) return 'velns';
  const ctx = tex.getContext();
  ctx.drawImage(src, 0, 0);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  // The hummock is the bottom quarter of the cutout. Starting higher took the
  // olive of his coat with it; starting there and going gently left the moss
  // still reading green at night, so the band is lower and the change firmer.
  const from = Math.floor(h * 0.7);
  for (let y = from; y < h; y++) {
    // Fade the effect in over the top of the band, so nothing has a seam.
    const k = Math.min(1, (y - from) / (h * 0.05));
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] === 0) continue;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      // Green and olive both: moss where red is level with green still reads
      // as green beside the bog's rust.
      const green = g - Math.max(r * 0.82, b);
      if (green <= 2) continue;
      const amt = Math.min(1, green / 14) * k;
      const l = 0.3 * r + 0.55 * g + 0.15 * b;
      // Russet, and a shade brighter than the moss was: under the bog's cold
      // tint a straight swap read as a dark hole rather than a hummock.
      d[i] = r + (l * 1.4 - r) * amt;
      d[i + 1] = g + (l * 0.72 - g) * amt;
      d[i + 2] = b + (l * 0.55 - b) * amt;
    }
  }
  ctx.putImageData(img, 0, 0);
  tex.refresh();
  return key;
}

export class VelnsScene extends Phaser.Scene {
  private narration!: Narration;
  private portrait!: Portrait;
  private riddleRight = false;
  /** Which of the opening riddles he drew this time. */
  private riddle!: OpeningRiddle;
  private quick = false;
  private bagUi!: Bag;
  private prompt!: Prompt;
  private painting!: Painting;
  private air!: Atmosphere;
  private phase: Phase = 'arrive';
  private devil!: Phaser.GameObjects.Image;
  private spots: Hotspot[] = [];
  private bridgeSpot: Hotspot | null = null;
  /** Out on the causeway: the walk has been started. */
  private walking = false;
  /** Which hummock the false light is over. */
  private lureAt = 0;
  private lure: Phaser.GameObjects.Container | null = null;
  /** A second, dimmer light over the other hummock: the bog has more than one. */
  private lure2: Phaser.GameObjects.Container | null = null;
  private beckonTimer: Phaser.Time.TimerEvent | null = null;
  private sparkTimer: Phaser.Time.TimerEvent | null = null;

  /** The cat walking the causeway ahead of the player, if it came. */
  private scout: Phaser.GameObjects.Sprite | null = null;
  /** The walk under way, if any. A counter tween, so killTweensOf(cat) misses it. */
  private scoutWalk: Phaser.Tweens.Tween | null = null;
  private scoutBusy = false;

  /** The night. */
  private built: Phaser.GameObjects.Image[] = [];
  private nightTimers: Phaser.Time.TimerEvent[] = [];
  private dawn: Phaser.GameObjects.Graphics | null = null;
  /** The sky greying towards the cocks, once it has started. */
  private dawnTween: Phaser.Tweens.Tween | null = null;
  private listedBargain = false;
  private greyed = false;
  private wind: WindPipeline | null = null;

  constructor() {
    super('Velns');
  }

  create(): void {
    audio.ambient('bog');

    // Phaser reuses this instance on every visit, so every bog starts over.
    this.riddleRight = false;
    this.riddle = Phaser.Utils.Array.GetRandom(opening as OpeningRiddle[]);
    this.quick = false;
    this.phase = 'arrive';
    this.listedBargain = false;
    this.greyed = false;
    this.walking = false;
    this.lureAt = 0;
    this.lure = null;
    this.lure2 = null;
    this.beckonTimer = null;
    this.sparkTimer = null;
    this.scout = null;
    this.scoutWalk = null;
    this.scoutBusy = false;
    this.spots = [];
    this.bridgeSpot = null;
    this.built = [];
    this.nightTimers = [];
    this.dawn = null;
    this.dawnTween = null;
    this.wind = null;
    state.set('scene', 'Velns');

    // The night waits while the player reads the book, the map, the settings
    // or the history. Scene events outlive a visit, so the listener goes with it.
    const onModal = (on: boolean) => this.holdNight(on);
    this.events.on(MODAL, onModal);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.events.off(MODAL, onModal));

    fadeIn(this);
    this.painting = new Painting(this, 'bg-bog');
    makeBlob(this);
    makePlank(this);
    defineAnims(this);

    const devil = this.painting.add(
      this.add
        .image(VELNS_POS.x, VELNS_POS.y, bogMossDevil(this))
        .setOrigin(0.5, 1)
        // Cooled into the bog's twilight — the cutout's moss base is daylight
        // green otherwise, and it gives the whole figure away as pasted on.
        .setTint(BOG_TINT)
        .setAlpha(0),
    );
    devil.setScale(430 / devil.height);
    // He breathes, and shifts his weight now and then.
    this.tweens.add({
      targets: devil,
      scaleY: devil.scaleY * 1.012,
      duration: 2900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
    this.tweens.add({
      targets: devil,
      angle: { from: -0.5, to: 0.7 },
      duration: 6100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
    this.devil = devil;

    this.air = new Atmosphere(this)
      .drift(this.painting.root, { scale: 1.025, duration: 52000 })
      .fog({ band: 0.46, height: 300, tint: 0x9fb0bb, alpha: 0.22, speed: 65000, layers: 3 })
      .fog({ band: 0.78, height: 260, tint: 0x7d8c96, alpha: 0.2, speed: 85000, layers: 2 })
      .wisps({ count: 5, band: [0.44, 0.74] })
      .breathe({ amount: 0.1, duration: 26000, tint: 0x060a10 });

    this.narration = new Narration(this);
    // His face, close: glinting eyes that blink, the grin that nods on every line.
    this.portrait = new Portrait(this, this.narration, {
      key: 'portrait-velns',
      name: velns.name,
      eyes: [
        { x: 209, y: 229 },
        { x: 294, y: 193 },
      ],
      lid: 0x0e0b0a,
      glint: 0xff9a40,
    });
    new Chrome(this, { log: () => this.narration.history });
    new Holdings(this, undefined, { bread: false });

    // Registered before the bag's own handler, so it sees what was in hand at
    // the moment of the click.
    this.input.on('pointerdown', (p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (p.button !== 0) return;
      const holding = this.bagUi?.holding ?? null;
      if (this.narration.advance()) return;
      // Poking at the bog with empty hands during the night is the shape of
      // someone who does not know what is wanted. Bring the list forward.
      if (!holding && !over.length) {
        if (this.phase === 'night') this.listBargain();
        else this.narration.mutter(velns.nothing);
      }
    });

    this.bagUi = new Bag(this);
    this.prompt = new Prompt(this);

    // The bargain is settled by handing something over out of the bag.
    this.bagUi.onUse = (id) => {
      if (id === 'sickle') {
        this.tell(velns.replies.sickle);
        return false;
      }
      if (this.phase !== 'night' || id === 'hat') {
        this.tell(items.notYet);
        return false;
      }
      this.offer(id);
      return true;
    };

    DainaCard.open(this, 'velns', () => {
      showBeing(this, 'velns', () => this.narration.say(velns.arrive, () => this.beginWade()));
    });
  }

  update(): void {
    // The bag glows while he is waiting to be paid, so "how do you settle it"
    // has somewhere obvious to be looked for.
    this.bagUi?.attention(this.phase === 'night' && !this.listedBargain && !this.bagUi.holding && !this.narration.busy);
  }

  /**
   * A remark on something the player tried. In the panel when it is free; at
   * the top of the frame when the panel is holding a decision.
   */
  private tell(line: Loc): void {
    if (this.narration.busy) this.prompt.flash(line);
    else this.narration.flash(line);
  }

  // --- the causeway ----------------------------------------------------------

  /**
   * Getting out to him: one tap on the causeway. The lights over the moss are
   * the only other thing that asks to be clicked, and they lie.
   */
  private beginWade(): void {
    this.narration.hide();
    this.phase = 'wade';
    this.prompt.show(velns.wade.prompt);

    this.spots.push(
      new Hotspot(this, {
        id: 'causeway',
        x: CAUSEWAY.x,
        y: CAUSEWAY.y,
        w: CAUSEWAY.w,
        h: CAUSEWAY.h,
        label: velns.wade.causeway,
        onClick: () => this.walkOut(),
      }),
    );
    HUMMOCKS.forEach((h, i) =>
      this.spots.push(
        new Hotspot(this, {
          id: `wisp${i}`,
          x: h.x,
          y: h.y - 60,
          r: 90,
          label: velns.wade.light,
          onClick: () => this.followLight(i),
        }),
      ),
    );

    this.placeLure(0);
    if (bag.has('cat')) this.releaseScout();
  }

  /**
   * Maldugunis: the lights that show a path where there is none.
   *
   * It used to sit over a hummock and pulse. Now it does what the belief says
   * they do: every few seconds it comes out over the water towards wherever the
   * player is standing, hangs there brightening, and draws back to its hummock
   * slowly, trailing sparks — follow me. A second, dimmer one idles over the
   * other hummock, so the bog never shows only one light to trust.
   */
  private placeLure(which: number): void {
    this.lureAt = which;
    const h = HUMMOCKS[which];
    if (!this.lure) {
      this.lure = this.makeWisp(h.x, h.y - 70, 1);
      this.lure2 = this.makeWisp(HUMMOCKS[1 - which].x, HUMMOCKS[1 - which].y - 60, 0.55);
      this.beckonTimer = this.time.addEvent({ delay: 5600, startAt: 2600, loop: true, callback: () => this.beckon() });
      this.sparkTimer = this.time.addEvent({ delay: 140, loop: true, callback: () => this.spark() });
    }
    this.tweens.killTweensOf(this.lure);
    this.showWisp(this.lure);
    this.tweens.add({
      targets: this.lure,
      x: h.x - Layout.width / 2,
      y: h.y - 70 - Layout.height / 2,
      duration: 1800,
      ease: 'Sine.easeInOut',
    });
    const other = HUMMOCKS[1 - which];
    if (this.lure2) {
      this.tweens.killTweensOf(this.lure2);
      this.showWisp(this.lure2);
      this.tweens.add({
        targets: this.lure2,
        x: other.x - Layout.width / 2,
        y: other.y - 60 - Layout.height / 2,
        duration: 2400,
        ease: 'Sine.easeInOut',
      });
    }
  }

  /** A halo and a hot core, breathing on their own. `power` dims the lesser one. */
  private makeWisp(x: number, y: number, power: number): Phaser.GameObjects.Container {
    const halo = this.add
      .image(0, 0, 'fx-blob')
      .setTint(0xffc860)
      .setBlendMode(Phaser.BlendModes.SCREEN)
      .setScale(1.5 * power)
      .setAlpha(0.45 * power);
    const core = this.add
      .image(0, 0, 'fx-blob')
      .setTint(0xfff4c8)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setScale(0.3 * power)
      .setAlpha(0.95 * power);
    // Its light lying on the black water under it.
    const pool = this.add
      .image(0, 70, 'fx-blob')
      .setTint(0xffb040)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setScale(1.3 * power, 0.28 * power)
      .setAlpha(0.3 * power);
    const w = this.painting.add(this.add.container(x, y, [pool, halo, core]).setAlpha(0));
    this.tweens.add({ targets: halo, alpha: { from: 0.25 * power, to: 0.55 * power }, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: core, scale: 0.38 * power, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    // Never quite still.
    this.tweens.add({ targets: [halo, core], y: { from: -7, to: 7 }, x: { from: -4, to: 4 }, duration: 2300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    return w;
  }

  /**
   * Fades a wisp up if it is not already lit. Every move starts by killing the
   * wisp's tweens, and the fade-in is one of them — killed half-way, it left
   * the light at nothing.
   */
  private showWisp(w: Phaser.GameObjects.Container): void {
    if (w.alpha < 1) this.tweens.add({ targets: w, alpha: 1, duration: 1000 });
  }

  /** Out over the water towards the player, a held breath, and slowly back. */
  private beckon(): void {
    const w = this.lure;
    if (!w || this.phase !== 'wade' || this.walking || this.narration.busy) return;
    const home = HUMMOCKS[this.lureAt];
    const standing = { x: CAT_BANK.x + 60, y: 960 };
    const toward = {
      x: Phaser.Math.Linear(home.x, standing.x, 0.55),
      y: Phaser.Math.Linear(home.y - 70, standing.y - 90, 0.55),
    };
    this.tweens.killTweensOf(w);
    this.showWisp(w);
    this.tweens.chain({
      targets: w,
      tweens: [
        { x: toward.x - Layout.width / 2, y: toward.y - Layout.height / 2, scale: 1.25, duration: 1700, ease: 'Sine.easeInOut' },
        { scale: 1.45, duration: 700, yoyo: true, ease: 'Sine.easeInOut' },
        { x: home.x - Layout.width / 2, y: home.y - 70 - Layout.height / 2, scale: 1, duration: 2400, ease: 'Sine.easeInOut' },
      ],
    });
    audio.play('chime', { volume: 0.12, rate: 1.7 });
  }

  /** Sparks shed by the lead light as it moves, drifting up and out. */
  private spark(): void {
    const w = this.lure;
    if (!w || w.alpha < 0.5) return;
    const sp = this.painting.add(
      this.add
        .image(w.x + Layout.width / 2 + Phaser.Math.Between(-10, 10), w.y + Layout.height / 2 + Phaser.Math.Between(-8, 8), 'fx-blob')
        .setTint(0xffe0a0)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(0.05)
        .setAlpha(0.7),
    );
    this.tweens.add({
      targets: sp,
      y: sp.y - Phaser.Math.Between(18, 40),
      x: sp.x + Phaser.Math.Between(-12, 12),
      alpha: 0,
      scale: 0.02,
      duration: Phaser.Math.Between(700, 1200),
      onComplete: () => sp.destroy(),
    });
  }

  /**
   * After the light, a step off the boards: knee-deep, and back. Nothing is
   * lost but a moment — and the belief is found, which is the point of it.
   */
  private followLight(which: number): void {
    if (this.walking) return;
    if (which !== this.lureAt) this.placeLure(which);
    audio.play('splash');
    this.cameras.main.shake(220, 0.004);
    this.prompt.flash(velns.wade.lured, 3600);
    lore.unlock('maldugunis');
    if (this.lure) this.tweens.add({ targets: this.lure, scale: 1.9, duration: 260, yoyo: true, ease: 'Quad.easeOut' });
    // The light moves on, as they do.
    this.time.delayedCall(700, () => {
      if (!this.walking) this.placeLure(1 - this.lureAt);
    });
  }

  /** Along the boards to the end, the cat ahead if it came. */
  private walkOut(): void {
    if (this.walking) return;
    this.walking = true;
    this.spots.forEach((s) => s.setEnabled(false));
    this.prompt.flash(velns.wade.walk, 2600);
    // Three footfalls on the boards, the cat a plank ahead.
    [0, 1, 2].forEach((n) =>
      this.time.delayedCall(n * 700, () => {
        audio.play('click', { volume: 0.45 });
        this.cameras.main.shake(70, 0.0012);
        this.moveScout(n + 1);
      }),
    );
    this.time.delayedCall(2300, () => this.arrive());
  }

  /** The end of the causeway: the lights go out and he is simply there. */
  private arrive(): void {
    this.prompt.hide(300);
    this.beckonTimer?.remove(false);
    this.sparkTimer?.remove(false);
    [this.lure, this.lure2].forEach((w) => {
      if (!w) return;
      this.tweens.killTweensOf(w);
      this.tweens.add({ targets: w, alpha: 0, duration: 900, onComplete: () => w.destroy() });
    });
    this.tweens.add({
      targets: this.devil,
      alpha: 1,
      duration: 1400,
      ease: 'Sine.easeOut',
      onComplete: () => this.recallScout(() => this.greet()),
    });
  }

  // --- the cat, going first ---------------------------------------------------

  private catHeight(y: number): number {
    const pts = [CAT_SPOTS[2], CAT_SPOTS[1], CAT_SPOTS[0], CAT_BANK];
    if (y <= pts[0].y) return pts[0].h;
    for (let i = 1; i < pts.length; i++) {
      if (y <= pts[i].y) {
        const t = (y - pts[i - 1].y) / (pts[i].y - pts[i - 1].y);
        return Phaser.Math.Linear(pts[i - 1].h, pts[i].h, t);
      }
    }
    return CAT_BANK.h;
  }

  private releaseScout(): void {
    this.bagUi.setAway('cat', true);
    this.prompt.flash(velns.wade.catAhead, 3200);
    audio.play('cat');
    this.bagUi.flyOut('item-cat', CAT_BANK.x, CAT_BANK.y - 60, {
      onLanded: () => {
        const cat = this.painting.add(
          this.add.sprite(CAT_BANK.x, CAT_BANK.y, 'cat-walk').setOrigin(0.5, 1).setTint(BOG_TINT),
        );
        cat.setScale(CAT_BANK.h / CAT_FRAME_H);
        this.scout = cat;
        this.moveScout(0);
      },
    });
  }

  /** Walks the cat to wait beside plank `n` — or back to the first, briskly. */
  private moveScout(n: number, back = false): void {
    const cat = this.scout;
    if (!cat) return;
    const to = CAT_SPOTS[Math.min(n, CAT_SPOTS.length - 1)];
    const at = this.screenOf(cat);
    // Two quick steps must not leave two walks pulling the cat two ways.
    this.haltScout(cat);
    const dx = to.x - at.x;
    const dy = to.y - at.y;
    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    if (back) {
      // It looks round at the splash first.
      audio.play('cat', { volume: 0.4 });
      cat.setFlipX(!cat.flipX);
    }
    // The legs set the pace: ground covered is the paw slide at this size.
    const hAvg = (this.catHeight(at.y) + to.h) / 2;
    const ground = Math.hypot(dx, dy * 1.6);
    const frames = (CAT_FRAME_H / CAT_PAW_SLIDE) * (ground / hAvg);
    const ms = Math.max(350, (frames / CAT_WALK_FPS) * 1000 * (back ? 0.6 : 1));
    this.scoutBusy = true;
    cat.setFlipX(dx < 0);
    cat.play({ key: CAT_WALK_ANIM, frameRate: back ? CAT_WALK_FPS * 1.6 : CAT_WALK_FPS });
    const from = { ...at };
    this.scoutWalk = this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: ms,
      ease: 'Linear',
      onUpdate: (tw) => {
        if (!cat.active) return;
        const v = tw.getValue() ?? 0;
        const x = Phaser.Math.Linear(from.x, to.x, v);
        const y = Phaser.Math.Linear(from.y, to.y, v);
        this.painting.setScreenPosition(cat, x, y);
        cat.setScale(this.catHeight(y) / CAT_FRAME_H);
      },
      onComplete: () => {
        this.scoutWalk = null;
        this.scoutBusy = false;
        if (!cat.active) return;
        cat.stop();
        cat.setFrame(0);
        // It sits and looks back at you, which here means facing left.
        cat.setFlipX(true);
      },
    });
  }

  /** Stops the cat where it stands, mid-stride or not. */
  private haltScout(cat: Phaser.GameObjects.Sprite): void {
    this.scoutWalk?.stop();
    this.scoutWalk = null;
    this.scoutBusy = false;
    if (!cat.active) return;
    cat.stop();
    cat.setFrame(0);
  }

  /** Where a painting child is on screen. */
  private screenOf(obj: Phaser.GameObjects.Components.Transform): { x: number; y: number } {
    return { x: obj.x + Layout.width / 2, y: obj.y + Layout.height / 2 };
  }

  /** The cat sees who is sitting there and gets back into the bag. */
  private recallScout(then: () => void): void {
    const cat = this.scout;
    if (!cat) {
      then();
      return;
    }
    this.scout = null;
    const wasWalking = this.scoutBusy;
    this.haltScout(cat);
    const at = this.screenOf(cat);
    this.prompt.flash(velns.wade.catBack, 2600);
    audio.play('cat', { volume: 0.5 });
    this.time.delayedCall(wasWalking ? 500 : 250, () => {
      cat.destroy();
      this.bagUi.fly('item-cat', at.x, at.y - 40);
      this.time.delayedCall(450, () => {
        this.bagUi.setAway('cat', false);
        this.time.delayedCall(900, then);
      });
    });
  }

  // --- the talk -------------------------------------------------------------

  private greet(): void {
    this.phase = 'talk';
    this.portrait.show();
    const lines = bag.has('cat') ? [...velns.greet.slice(0, 1), velns.catNoticed, ...velns.greet.slice(1)] : velns.greet;
    this.narration.say(lines, () => this.askRiddle());
  }

  /**
   * His opening riddle, drawn from the pool when the scene starts.
   *
   * The wind one is answered by the bog itself, for anyone looking; the frost
   * one is answered by what he is standing in. Either way a wrong answer is
   * not the end of it — he offers the second, harder one, because he is bored.
   */
  private askRiddle(): void {
    this.gust();
    const r = this.riddle;
    this.narration.ask(
      r.ask,
      r.choices.map((label, i) => ({ label, onPick: () => this.answerFirst(i === r.right) })),
    );
  }

  /** A gust across the bog: mist racing, lights pushed, the reeds bending. */
  private gust(): void {
    this.air.gust(8, 2600);
    audio.play('gust');
    audio.bedLevel(1.35, 400);
    this.time.delayedCall(1200, () => audio.bedLevel(1, 1600));
    this.wind = attachWind(this.painting.root, { amp: 0, horizon: 0.5, ground: 1.05 });
    const wind = this.wind;
    if (!wind) return;
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 2600,
      onUpdate: (tw) => {
        wind.amp = 0.0055 * Math.sin(Math.PI * (tw.getValue() ?? 0));
      },
      onComplete: () => {
        this.painting.root.resetPostPipeline();
        this.wind = null;
      },
    });
  }

  private answerFirst(correct: boolean): void {
    if (correct) {
      this.riddleRight = true;
      this.narration.say([this.riddle.onRight], () => {
        this.narration.ask(velns.askBack.lead, [
          {
            label: velns.askBack.ask,
            onPick: () => {
              this.quick = true;
              this.devilFlinch();
              this.narration.say([velns.askBack.riddle, velns.askBack.stumped], () => this.speakTerms());
            },
          },
          { label: velns.askBack.skip, onPick: () => this.speakTerms() },
        ]);
      });
      return;
    }
    this.devilLaugh();
    this.narration.say([this.riddle.onWrong], () => {
      this.narration.ask(velns.riddle2, [
        { label: velns.riddle2Choices.beer, onPick: () => this.answerSecond(false) },
        { label: velns.riddle2Choices.berries, onPick: () => this.answerSecond(false) },
        { label: velns.riddle2Choices.sleep, onPick: () => this.answerSecond(true) },
      ]);
    });
  }

  private answerSecond(correct: boolean): void {
    this.riddleRight = correct;
    if (!correct) this.devilLaugh();
    this.narration.say([correct ? velns.riddle2Right : velns.riddle2Wrong], () => this.speakTerms());
  }

  private devilLaugh(): void {
    this.tweens.add({ targets: this.devil, y: this.devil.y - 10, duration: 90, yoyo: true, repeat: 3, ease: 'Sine.easeInOut' });
  }

  private devilFlinch(): void {
    this.tweens.add({ targets: this.devil, x: this.devil.x + 14, duration: 140, yoyo: true, ease: 'Quad.easeOut' });
  }

  /**
   * The terms, and the night begins on the same breath: he is building before
   * he has finished the sentence, and the bag is already the thing to reach for.
   */
  private speakTerms(): void {
    this.beginNight();
    this.narration.say(velns.terms, () => {
      this.narration.hide();
      this.prompt.show(velns.night.prompt);
    });
  }

  // --- the night ------------------------------------------------------------

  private beginNight(): void {
    this.phase = 'night';
    // The legend is this: a bridge in one night, before the cock crows.
    lore.unlock('velnaTilts');
    const every = this.quick ? NIGHT.quickEveryMs : NIGHT.everyMs;

    this.nightTimers.push(
      this.time.addEvent({
        delay: every,
        repeat: NIGHT.planks - 1,
        startAt: every - 900,
        callback: () => this.layPlank(),
      }),
      this.time.addEvent({ delay: NIGHT.listAfterMs, callback: () => this.listBargain() }),
      this.time.addEvent({ delay: NIGHT.dawnFromMs, callback: () => this.greyDawn() }),
      this.time.addEvent({ delay: NIGHT.cockMs, callback: () => this.offer('dawn') }),
    );

    // The sky, slowly. Drawn over the painting's sky and nothing else.
    const g = this.add.graphics().setDepth(4).setBlendMode(Phaser.BlendModes.SCREEN).setAlpha(0);
    g.fillGradientStyle(0xaeb9c6, 0xb8c0cc, 0x3c4450, 0x3c4450, 1, 1, 0, 0);
    g.fillRect(0, 0, Layout.width, 470);
    this.dawn = g;
    if (keysOf(this).modal) this.holdNight(true);
  }

  /**
   * Stops the night where it is, or lets it go on. Only the night's own clock:
   * the scene's timers also type the settings page's sample line, and the
   * panels drawn over the bog animate on its tweens.
   */
  private holdNight(on: boolean): void {
    if (this.phase !== 'night') return;
    this.nightTimers.forEach((t) => (t.paused = on));
    if (on) this.dawnTween?.pause();
    else this.dawnTween?.resume();
  }

  private stopNight(): void {
    this.nightTimers.forEach((t) => t.remove(false));
    this.nightTimers = [];
    this.bridgeSpot?.setEnabled(false);
  }

  /** One more plank, dropped into place with a knock and a ring on the water. */
  private layPlank(fast = false): void {
    const i = this.built.length;
    if (i >= NIGHT.planks) return;
    const b = BRIDGE[i];
    const img = this.painting.add(
      this.add
        .image(b.x, b.y - (fast ? 14 : 36), 'fx-plank')
        .setTint(BOG_TINT)
        .setAngle(4 + (i % 2 ? -2 : 2))
        .setAlpha(0),
    );
    img.setScale(b.w / img.width, (b.w * 0.17) / img.height);
    this.built.push(img);
    this.tweens.add({
      targets: img,
      y: img.y + (fast ? 14 : 36),
      alpha: 1,
      duration: fast ? 160 : 420,
      ease: fast ? 'Quad.easeIn' : 'Bounce.easeOut',
      onComplete: () => {
        audio.play('tally', { volume: fast ? 0.2 : 0.35, rate: 0.7 + i * 0.02 });
        if (!fast) this.ripple(b.x, b.y + 8, b.w);
      },
    });
    // He works with his hands: a small gesture each time.
    if (!fast) this.tweens.add({ targets: this.devil, angle: this.devil.angle - 3, duration: 160, yoyo: true, ease: 'Sine.easeInOut' });

    if (i === 0 && this.phase === 'night') this.addBridgeSpot();
    if (i === NIGHT.planks - 1 && this.phase === 'night') this.prompt.flash(velns.night.built, 2800);
  }

  private ripple(x: number, y: number, w: number): void {
    const ring = this.painting.add(this.add.graphics().setPosition(x, y));
    const k = { r: 0 };
    this.tweens.add({
      targets: k,
      r: 1,
      duration: 900,
      ease: 'Sine.easeOut',
      onUpdate: () => {
        ring.clear();
        ring.lineStyle(2, 0xc9d3da, 0.45 * (1 - k.r));
        ring.strokeEllipse(0, 0, w * (0.8 + 0.6 * k.r), 10 + 22 * k.r);
      },
      onComplete: () => ring.destroy(),
    });
  }

  /** Stepping onto the new bridge yourself — asked, not assumed. */
  private addBridgeSpot(): void {
    this.bridgeSpot = new Hotspot(this, {
      id: 'bridge',
      x: BRIDGE_SPOT.x,
      y: BRIDGE_SPOT.y,
      w: BRIDGE_SPOT.w,
      h: BRIDGE_SPOT.h,
      label: velns.night.bridgeLabel,
      guard: () => !this.bagUi.holding,
      onClick: () => {
        if (this.phase !== 'night') return;
        this.narration.ask(velns.night.stepAsk, [
          { label: velns.night.stepYes, onPick: () => this.offer('self') },
          { label: velns.night.stepNo, onPick: () => this.narration.hide() },
        ]);
      },
    });
    this.spots.push(this.bridgeSpot);
  }

  /** The first grey in the east, and the frogs falling quiet. */
  private greyDawn(): void {
    if (this.phase !== 'night' || this.greyed || !this.dawn) return;
    this.greyed = true;
    if (!this.narration.busy) this.prompt.flash(velns.night.greying, 3000);
    const rest = NIGHT.cockMs - NIGHT.dawnFromMs;
    this.dawnTween = this.tweens.add({ targets: this.dawn, alpha: 0.42, duration: rest, ease: 'Sine.easeIn' });
    // The frogs fall quiet over the same half-minute.
    audio.bedLevel(0.35, rest);
  }

  /** The bargain as a list of sentences — the fallback, not the first offer. */
  private listBargain(): void {
    if (this.phase !== 'night' || this.listedBargain || this.narration.busy) return;
    this.listedBargain = true;
    this.prompt.hide(250);
    const choices: Choice[] = [];
    if (bag.has('cat')) choices.push({ label: velns.choices.cat, onPick: () => this.offer('cat') });
    if (bag.has('bread')) choices.push({ label: velns.choices.bread, onPick: () => this.offer('bread') });
    choices.push({ label: velns.choices.self, onPick: () => this.offer('self') });
    this.narration.ask(velns.question, choices);
  }

  /** Settles the bargain — from the bag, the list, the bridge, or the cocks. */
  private offer(pick: VelnsPick): void {
    if (this.phase !== 'night') return;
    this.phase = 'resolved';
    this.stopNight();
    this.prompt.hide(250);
    if ((pick === 'cat' || pick === 'bread') && this.bagUi.holding === pick) {
      this.bagUi.consumeHeld();
    } else {
      this.bagUi.putBack();
      if (pick === 'cat' || pick === 'bread') bag.remove(pick);
    }
    this.resolve(pick);
  }

  // --- the outcome ------------------------------------------------------------

  private resolve(pick: VelnsPick): void {
    const run = state.get();
    const loaf: Loaf = loafFrom(run.jumisPick);
    const outcome = velnsOutcome(pick, this.riddleRight, loaf);
    const misses = velnsMisses(pick, this.riddleRight, loaf);
    const gone = devilGone(pick, loaf);
    const good = outcome === 'good';

    // Answered as an equal and paid in full: he leaves his hat.
    const respect = good && this.riddleRight;

    // Commit now, in the same moment the offering left the bag — the hat
    // included, so a tab closed while it is still falling does not lose it.
    // It stays out of the tray until it has visibly landed in the bag.
    // The jug is booked here with everything else: he names it on the way out
    // whatever happened, so there is no ending in which the debt is not owed.
    state.patch({ velns: outcome, velnsPick: pick, catLost: catLost(pick), devilGone: gone, jugOwed: true });
    track('bog-settled', { pick, riddles: this.riddleRight ? 'right' : 'wrong', outcome });
    if (respect) {
      this.bagUi.setAway('hat', true);
      bag.add('hat');
    }

    const o = velns.outcomes;
    const fumbled = !this.riddleRight;
    const lines =
      pick === 'self'
        ? o.self
        : pick === 'dawn'
          ? o.dawn
          : pick === 'cat'
            ? fumbled
              ? o.catFumbled
              : o.cat
            : loaf === 'jumis'
              ? o.breadJumis
              : loaf === 'thin'
                ? o.breadPoor
                : fumbled
                  ? o.breadGoodFumbled
                  : o.breadGood;

    this.narration.dismiss();

    // The cock is written into the last line of the winning bread outcomes and
    // the first of the dawn; the sound lands on the sentence.
    const crowsOnLast = lines === o.breadGood || lines === o.breadGoodFumbled || lines === o.breadJumis;
    const head = crowsOnLast ? lines.slice(0, -1) : [...lines];
    const tail = crowsOnLast ? lines.slice(-1) : [];

    const r = gone ? reckoning.velns.gone : good ? reckoning.velns.good : reckoning.velns.poor;
    const keptCat = pick !== 'cat' && bag.has('cat');
    let gain = keptCat ? joinLoc(r.gain, reckoning.velns.catKept) : r.gain;
    if (respect) gain = joinLoc(gain, reckoning.velns.hatKept);

    const reckon = () => {
      this.narration.hide();
      new Reckoning(this, {
        sign: 'crossing',
        good,
        verdict: good && !gone && pick === 'bread' ? reckoning.velns.outwitted : r.verdict,
        gain,
        missed: this.missedLine(misses),
        cost: good && pick === 'cat' ? reckoning.velns.catCost : null,
        // The bog's belief, as a card: the cock if it crowed, the one-night
        // bridge otherwise.
        onDone: () => showBelief(this, lore.has('gailis') ? 'gailis' : 'velnaTilts', () => goTo(this, 'Village')),
      });
    };
    // Last of all, from wherever he has got to by then: what is still owed.
    // After the hat, not before it — he takes that off while he is still
    // standing there, and calls the debt back once he is in the moss.
    const owed = () => this.narration.say([velns.jug[jugLine(pick, loaf)]], reckon);
    const finish = () => (respect ? this.leaveHat(owed) : owed());

    const crow = () => {
      audio.play('cock');
      lore.unlock('gailis');
    };

    const play = () =>
      this.narration.say(head, () => {
        if (!tail.length) return finish();
        crow();
        if (good) this.devilLeaves();
        this.narration.say(tail, finish);
      });

    switch (pick) {
      case 'cat':
        this.finishBridge(() => this.walkCat(() => {
          this.devilLeaves(-1);
          play();
        }));
        break;
      case 'bread':
        this.throwBread(loaf !== 'thin', () => {
          if (loaf === 'thin') play();
          else this.finishBridge(play);
        });
        break;
      case 'self':
        this.tweens.add({
          targets: this.devil,
          y: this.devil.y - 26,
          scaleY: this.devil.scaleY * 1.04,
          duration: 180,
          ease: 'Back.easeOut',
          onComplete: () => this.time.delayedCall(400, play),
        });
        break;
      case 'dawn':
        crow();
        if (this.dawn) {
          this.tweens.killTweensOf(this.dawn);
          this.tweens.add({ targets: this.dawn, alpha: 0.55, duration: 900 });
        }
        // The crow, then he shrugs and goes — on the line that says so.
        this.time.delayedCall(700, () =>
          this.narration.say(lines.slice(0, 1), () => {
            this.devilLeaves();
            this.sinkPlanks();
            this.narration.say(lines.slice(1), finish);
          }),
        );
        break;
    }
  }

  /**
   * The hat, set down on the planks where he sat, and into the bag. Said while
   * it happens, so the gift is seen before the verdict card covers the bog.
   */
  private leaveHat(then: () => void): void {
    const from = { x: VELNS_POS.x - 20, y: VELNS_POS.y - 360 };
    const rest = { x: 1170, y: 628 };
    const hat = this.painting.add(this.add.image(from.x, from.y, 'item-hat').setTint(BOG_TINT).setAlpha(0));
    hat.setScale(96 / hat.width);
    this.tweens.add({ targets: hat, alpha: 1, duration: 300 });
    this.tweens.add({
      targets: hat,
      x: rest.x - Layout.width / 2,
      y: rest.y - Layout.height / 2,
      angle: -14,
      duration: 900,
      ease: 'Quad.easeIn',
      onComplete: () => audio.play('bag', { volume: 0.3 }),
    });
    this.narration.say([velns.hat], () => {
      this.narration.hide();
      hat.destroy();
      this.bagUi.fly('item-hat', rest.x, rest.y);
      this.time.delayedCall(420, () => this.bagUi.setAway('hat', false));
      this.time.delayedCall(700, then);
    });
  }

  /** Whatever is still missing goes down in one breath: a kept bargain. */
  private finishBridge(then: () => void): void {
    const left = NIGHT.planks - this.built.length;
    for (let k = 0; k < left; k++) this.time.delayedCall(k * 110, () => this.layPlank(true));
    this.time.delayedCall(left * 110 + 450, then);
  }

  /** An unpaid bridge does not last till morning. */
  private sinkPlanks(): void {
    this.built.forEach((img, i) => {
      this.tweens.add({
        targets: img,
        y: img.y + 14 + i * 2,
        angle: img.angle + Phaser.Math.Between(-9, 9),
        alpha: 0.18,
        duration: 2600,
        delay: 300 + (this.built.length - i) * 180,
        ease: 'Sine.easeIn',
      });
    });
  }

  /** He gets up and goes into the bog. */
  private devilLeaves(dir = 1): void {
    this.tweens.add({
      targets: this.devil,
      alpha: 0,
      x: this.devil.x + 70 * dir,
      duration: 1600,
      ease: 'Sine.easeIn',
    });
  }

  /** The cat walks the new bridge, unhurried, and away. */
  private walkCat(done: () => void): void {
    audio.play('cat');
    const { from, to } = CAT_CROSS;
    this.bagUi.flyOut('item-cat', from.x, from.y - 40, {
      size: 90,
      onLanded: () => {
        const cat = this.painting.add(this.add.sprite(from.x, from.y, 'cat-walk').setOrigin(0.5, 1).setTint(BOG_TINT));
        cat.setFlipX(true);
        cat.play(CAT_WALK_ANIM);
        cat.setScale(from.h / CAT_FRAME_H);
        const hAvg = (from.h + to.h) / 2;
        const ground = Math.hypot(to.x - from.x, (to.y - from.y) * 1.6);
        const ms = ((CAT_FRAME_H / CAT_PAW_SLIDE) * (ground / hAvg) / CAT_WALK_FPS) * 1000;
        this.tweens.addCounter({
          from: 0,
          to: 1,
          duration: ms,
          ease: 'Linear',
          onUpdate: (tw) => {
            const v = tw.progress;
            const y = Phaser.Math.Linear(from.y, to.y, v);
            this.painting.setScreenPosition(cat, Phaser.Math.Linear(from.x, to.x, v), y);
            cat.setScale(Phaser.Math.Linear(from.h, to.h, v) / CAT_FRAME_H);
            cat.setAlpha(v < 0.8 ? 1 : (1 - v) / 0.2);
          },
          onComplete: () => {
            cat.destroy();
            done();
          },
        });
      },
    });
  }

  /**
   * Half the loaf, thrown across. A good year's bread lands like bread; a thin
   * year's lands like a stone.
   */
  private throwBread(good: boolean, done: () => void): void {
    const { from, to, peak, ms } = THROW;
    const loaf = this.painting.add(this.add.image(from.x, from.y, textureFor('bread')).setTint(BOG_TINT));
    const s = 64 / Math.max(loaf.width, loaf.height);
    loaf.setScale(s);

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: ms,
      ease: 'Linear',
      onUpdate: (tw) => {
        const v = tw.getValue() ?? 0;
        this.painting.setScreenPosition(
          loaf,
          Phaser.Math.Linear(from.x, to.x, v),
          Phaser.Math.Linear(from.y, to.y, v) - Math.sin(v * Math.PI) * peak,
        );
        loaf.setScale(s * (1 - 0.3 * v));
        loaf.setAngle(v * 320);
      },
      onComplete: () => {
        if (good) {
          this.tweens.add({ targets: loaf, y: loaf.y - 8, duration: 140, yoyo: true, ease: 'Quad.easeOut' });
          // He leaps up: "bread is not living!"
          this.tweens.add({ targets: this.devil, y: this.devil.y - 30, duration: 160, yoyo: true, ease: 'Quad.easeOut' });
        } else {
          this.cameras.main.shake(160, 0.004);
        }
        this.time.delayedCall(650, done);
      },
    });
  }

  /**
   * What the player should have done, naming every reason that applies — a
   * bridge lost two ways at once gets both reasons.
   */
  private missedLine(misses: VelnsMiss[]): Loc | null {
    if (!misses.length) return null;
    const poor = reckoning.velns.poor;
    const why: Record<VelnsMiss, Loc> = {
      riddle: poor.missedRiddle,
      self: poor.missedSelf,
      bread: poor.missedBread,
      dawn: poor.missedDawn,
    };
    return joinLoc(...misses.map((m) => why[m]), misses.length > 1 ? poor.thenWholeBoth : poor.thenWhole);
  }
}
