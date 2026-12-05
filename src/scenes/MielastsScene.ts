import Phaser from 'phaser';
import { fillLoc, type Loc } from '../core/i18n';
import { cards, feast, guests, mugLabel, paraugsUi, type Guest, type Place } from '../content/paraugs2';
import { Hex, Layout, Palette, Timing, px, scaled } from '../core/theme';
import { audio } from '../core/audio';
import { flags } from '../core/flags';
import { Narration } from '../ui/Narration';
import { Hotspot } from '../ui/Hotspot';
import { Chrome } from '../ui/Chrome';
import { Painting } from '../ui/Painting';
import { Atmosphere } from '../fx/Atmosphere';
import { makeBlob } from '../fx/textures';
import { fadeIn, goTo } from './transition';
import { GoalLine, button, contentNote, heardSheet, locText, ownMark, showCard, sourcesSheet } from './paraugsUi';

/**
 * Chapter 2 sample, scene two — the feast of the dead (chapter plan, scene 3).
 * The heart of the VKKF pitch, so the whole beat is here in grey-box form:
 *
 *   1. the content note
 *   2. the gossip at the well while you haul wood: two clues per person, one
 *      plain and one oblique, kept in «Dzirdēts»
 *   3. the name puzzle: five names, six places, each marked by an object.
 *      Pick a name, then a place. Anna checks when asked; she says when most
 *      are right and never which. After two tries she moves one herself.
 *      The child's place is never the hard one.
 *   4. the cracked mug: no clue anywhere. Anna fills it herself and won't say.
 *   5. you carry the splinter and call each by name (Šmits 32509, 32512, 32521)
 *   6. about ten seconds of dark with captions. Look, and her hand covers your
 *      eyes (32521). "One day you'll call mine."
 *   7. dawn: sweep them out, by the road and not over the fields (32509,
 *      32521, 32531)
 *
 * The room is the istaba, as in the chapter plan; whether it moves to the
 * rija on Mārtiņu vakars (Vecumnieki, 32542) is Valdis's call. Positions are
 * read off the placeholder painting (art-src/ch2/velu_galds_placeholder.jpg).
 */

const PLACES: Record<Place, { x: number; y: number; r: number }> = {
  mikelis: { x: 395, y: 900, r: 90 },
  trine: { x: 655, y: 600, r: 100 },
  lote: { x: 590, y: 805, r: 70 },
  jekabs: { x: 1075, y: 880, r: 70 },
  lize: { x: 1195, y: 760, r: 95 },
  mug: { x: 1530, y: 830, r: 100 },
};
/** The splinter in its holder. */
const SPLINTER = { x: 965, y: 400 } as const;
const GUESTS: readonly Guest[] = ['mikelis', 'trine', 'lote', 'jekabs', 'lize'];
/** The dark lasts this long whatever the player does. */
const DARK_MS = 10000;

type Phase = 'intro' | 'puzzle' | 'call' | 'dark' | 'after';

export class MielastsScene extends Phaser.Scene {
  private narration!: Narration;
  private goal!: GoalLine;
  private phase: Phase = 'intro';
  /** Which name sits at which place. */
  private seat: Partial<Record<Guest, Guest>> = {};
  private picked: Guest | null = null;
  private tries = 0;
  private fewAt = 0;
  private called = new Set<Place>();
  private heard: Loc[] = [];
  private chips: Partial<Record<Guest, Phaser.GameObjects.Text>> = {};
  private tags: Partial<Record<Guest, Phaser.GameObjects.Text>> = {};
  private ui: Phaser.GameObjects.GameObject[] = [];
  private flame!: Phaser.GameObjects.Image;
  private peeked = false;

  constructor() {
    super('Ch2Mielasts');
  }

  create(): void {
    this.phase = 'intro';
    this.seat = {};
    this.picked = null;
    this.tries = 0;
    this.fewAt = 0;
    this.called = new Set();
    this.heard = [];
    this.chips = {};
    this.tags = {};
    this.ui = [];
    this.peeked = false;
    // Silence is planned (Production notes, audio): no bed under the feast.
    audio.ambient(null);
    fadeIn(this, Timing.fade * 2);
    makeBlob(this);

    const painting = new Painting(this, 'bg-ch2-galds');
    this.flame = this.add
      .image(SPLINTER.x, SPLINTER.y, 'fx-blob')
      .setTint(0xffb25a)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0.3)
      .setDepth(10);
    this.flame.setScale(260 / this.flame.width);
    this.tweens.add({ targets: this.flame, alpha: 0.4, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    if (flags.fx) {
      new Atmosphere(this).drift(painting.root, { scale: 1.025, duration: 70000 }).breathe({ amount: 0.05, duration: 30000 });
    }

    this.narration = new Narration(this);
    new Chrome(this, { log: () => this.narration.history });
    this.goal = new GoalLine(this);
    this.input.on('pointerdown', () => {
      if (this.phase === 'dark') return this.peek();
      this.narration.advance();
    });

    for (const p of Object.keys(PLACES) as Place[]) {
      const label = p === 'mug' ? mugLabel : guests[p].object;
      new Hotspot(this, { id: p, ...PLACES[p], label, onClick: () => this.place(p) });
    }

    contentNote(this, () => this.intro());
  }

  /* ---------------------------------------------------------------- */

  private intro(): void {
    // The gossip at the well. Each line goes into «Dzirdēts» as it is said.
    this.heard = feast.clues.map((c) => c.line);
    this.narration.say([...feast.wood, ...this.heard, ...feast.arrive], () => {
      this.narration.hide();
      this.startPuzzle();
    });
  }

  private startPuzzle(): void {
    this.phase = 'puzzle';
    this.goal.set(paraugsUi.goal.table);
    ownMark(this, Layout.width / 2, Layout.height * 0.56, paraugsUi.ownMarkTable);
    const { width } = Layout;
    const y = scaled(250);
    const gap = scaled(210);
    const x0 = width / 2 - (gap * (GUESTS.length - 1)) / 2;
    GUESTS.forEach((g, i) => {
      const chip = button(this, x0 + i * gap, y, () => guests[g].name, () => this.pick(g), { depth: 560, size: 26 });
      this.chips[g] = chip;
      this.ui.push(chip);
    });
    // «Dzirdēts» and the check sit in the bottom corners, clear of the table:
    // under the names they covered the spindle at phone type size.
    const foot = Layout.height - scaled(48);
    const heard = button(this, 0, foot, () => paraugsUi.heard, () => heardSheet(this, this.heard), { depth: 495, size: 24 });
    heard.setOrigin(0, 0.5).setX(scaled(36));
    const ask = button(this, 0, foot, () => paraugsUi.ready, () => this.check(), { depth: 495, size: 24, primary: true });
    ask.setOrigin(1, 0.5).setX(width - scaled(36));
    this.ui.push(heard, ask);
  }

  private pick(g: Guest): void {
    if (this.phase !== 'puzzle' || this.narration.busy) return;
    this.picked = this.picked === g ? null : g;
    this.paintChips();
  }

  private paintChips(): void {
    for (const g of GUESTS) {
      const chip = this.chips[g];
      if (!chip) continue;
      const seated = Object.values(this.seat).includes(g);
      chip.setColor(this.picked === g ? Hex.ryeBright : seated ? Hex.mist : Hex.parchmentDim);
      chip.setBackgroundColor(this.picked === g ? 'rgba(107,88,66,0.9)' : 'rgba(20,22,26,0.7)');
    }
  }

  /** A tap on a place: seat the picked name, or in the calling phase, call. */
  private place(p: Place): void {
    if (this.narration.busy) return;
    if (this.phase === 'call') return this.call(p);
    if (this.phase !== 'puzzle') return;
    if (p === 'mug') {
      this.narration.flash(feast.mugLook);
      return;
    }
    if (!this.picked) {
      this.narration.flash(fillLoc(feast.placeLook, guests[p].object));
      return;
    }
    // One place per name: lift it from wherever it was.
    for (const k of GUESTS) if (this.seat[k] === this.picked) delete this.seat[k];
    this.seat[p] = this.picked;
    audio.play('bag', { volume: 0.25 });
    this.picked = null;
    this.drawTags();
    this.paintChips();
  }

  /** The names, written small above the places they were given. */
  private drawTags(): void {
    for (const k of GUESTS) {
      this.tags[k]?.destroy();
      delete this.tags[k];
      const who = this.seat[k];
      if (!who) continue;
      const at = PLACES[k];
      this.tags[k] = locText(this, at.x, at.y - at.r - scaled(10), () => guests[who].name, {
        fontSize: px(24),
        color: Hex.parchment,
        backgroundColor: 'rgba(20,22,26,0.78)',
        padding: { x: scaled(12), y: scaled(6) },
      })
        .setOrigin(0.5, 1)
        .setDepth(495);
    }
  }

  private check(): void {
    if (this.phase !== 'puzzle' || this.narration.busy) return;
    if (GUESTS.some((k) => !this.seat[k])) {
      this.narration.flash(feast.notAll);
      return;
    }
    const right = GUESTS.filter((k) => this.seat[k] === k).length;
    if (right === GUESTS.length) return this.solved();
    this.tries++;
    const reply = right >= 3 ? feast.most : feast.few[this.fewAt++ % feast.few.length];
    if (this.tries >= 2) {
      // She moves one name to where it belongs, swapping with whoever sat there.
      const wrong = GUESTS.find((k) => this.seat[k] !== k)!;
      const was = (GUESTS.find((k) => this.seat[k] === wrong) ?? wrong) as Guest;
      const displaced = this.seat[wrong]!;
      this.seat[was] = displaced;
      this.seat[wrong] = wrong;
      this.narration.say([reply, feast.fixOne], () => {
        this.narration.hide();
        this.drawTags();
        if (GUESTS.every((k) => this.seat[k] === k)) this.solved();
      });
      return;
    }
    this.narration.say([reply], () => this.narration.hide());
  }

  private solved(): void {
    this.phase = 'after';
    this.goal.set(null);
    this.ui.forEach((o) => o.destroy());
    this.ui = [];
    this.narration.say([...feast.solved, ...feast.mug, feast.callIntro], () => {
      this.narration.hide();
      this.phase = 'call';
      this.goal.set(paraugsUi.goal.call);
      // The flame is yours now; it goes where you call.
      this.tweens.killTweensOf(this.flame);
      this.flame.setAlpha(0.42);
    });
  }

  /** The splinter goes to each place in turn, and the name is said. The mug last. */
  private call(p: Place): void {
    if (this.called.has(p)) return;
    if (p === 'mug' && this.called.size < GUESTS.length) {
      this.narration.flash(feast.mugLook);
      return;
    }
    this.called.add(p);
    const at = PLACES[p];
    this.tweens.add({ targets: this.flame, x: at.x, y: at.y - at.r * 0.4, duration: 700, ease: 'Sine.easeInOut' });
    this.tags[p as Guest]?.setColor(Hex.ryeBright);
    const line = p === 'mug' ? feast.callMug : fillLoc(feast.call, guests[p].name);
    this.narration.say([line], () => {
      this.narration.hide();
      if (this.called.size === GUESTS.length + 1) this.time.delayedCall(600, () => this.dark());
    });
  }

  /* ---------------------------------------------------------------- */

  /**
   * About ten seconds of dark: no painting, only the captions of what is
   * heard, one after another. Nothing jumps; any input or none moves on.
   */
  private dark(): void {
    this.goal.set(null);
    Object.values(this.tags).forEach((tag) => tag?.destroy());
    this.narration.say([feast.dark.before], () => {
      this.narration.hide();
      this.phase = 'dark';
      const { width, height } = Layout;
      const black = this.add.rectangle(width / 2, height / 2, width, height, Palette.ink, 0).setDepth(650);
      this.tweens.add({ targets: black, fillAlpha: 1, duration: 1200, ease: 'Sine.easeIn' });
      this.tweens.add({ targets: this.flame, alpha: 0, duration: 800 });
      const caps: Phaser.GameObjects.Text[] = [];
      feast.dark.captions.forEach((c, i) => {
        this.time.delayedCall(1800 + i * 2000, () => {
          const cap = locText(this, width / 2, height * 0.36 + i * scaled(58), () => c, {
            fontSize: px(26),
            color: Hex.parchmentDim,
            fontStyle: 'italic',
          })
            .setOrigin(0.5)
            .setDepth(660)
            .setAlpha(0);
          caps.push(cap);
          this.tweens.add({ targets: cap, alpha: 1, duration: 900 });
        });
      });
      this.time.delayedCall(DARK_MS, () => {
        this.phase = 'after';
        this.peekText?.destroy();
        this.tweens.add({ targets: caps, alpha: 0, duration: 800, onComplete: () => caps.forEach((c) => c.destroy()) });
        this.tweens.add({
          targets: black,
          fillAlpha: 0,
          duration: 1800,
          delay: 400,
          ease: 'Sine.easeOut',
          onComplete: () => black.destroy(),
        });
        this.flame.setPosition(SPLINTER.x, SPLINTER.y);
        this.tweens.add({ targets: this.flame, alpha: 0.32, duration: 1400, delay: 600 });
        this.time.delayedCall(2000, () => this.afterDark());
      });
    });
  }

  private peekText: Phaser.GameObjects.Text | null = null;

  /** Trying to look: her hand covers your eyes. Once. */
  private peek(): void {
    if (this.peeked) return;
    this.peeked = true;
    const { width, height } = Layout;
    this.peekText = locText(this, width / 2, height * 0.72, () => feast.dark.peek, {
      fontSize: px(26),
      color: Hex.parchment,
      align: 'center',
      wordWrap: { width: width * 0.66 },
    })
      .setOrigin(0.5)
      .setDepth(670)
      .setAlpha(0);
    this.tweens.add({ targets: this.peekText, alpha: 1, duration: 600 });
  }

  private afterDark(): void {
    this.narration.say(feast.after, () => {
      this.narration.ask(null, [
        { label: feast.answer.notYet, onPick: () => this.narration.say([feast.answerReply], () => this.cardThenDawn()) },
        { label: feast.answer.quiet, onPick: () => this.narration.say([feast.quietReply], () => this.cardThenDawn()) },
      ]);
    });
  }

  private cardThenDawn(): void {
    this.narration.hide();
    showCard(this, cards.saukt, () => {
      this.goal.set(paraugsUi.goal.sweep);
      this.narration.say(feast.dawn, () => this.askSweep());
    });
  }

  private askSweep(): void {
    this.narration.ask(feast.sweepAsk, [
      { label: feast.sweepRoad, onPick: () => this.swept() },
      { label: feast.sweepFields, onPick: () => this.narration.say([feast.sweepWrong], () => this.askSweep()) },
    ]);
  }

  private swept(): void {
    this.goal.set(null);
    audio.play('sheaf', { volume: 0.3, rate: 0.8 });
    this.narration.say(feast.swept, () => {
      this.narration.hide();
      ownMark(this, Layout.width / 2, Layout.height * 0.3, paraugsUi.ownMarkLoaf);
      showCard(this, cards.izslaucit, () => {
        sourcesSheet(
          this,
          feast.end,
          () => goTo(this, 'Ch2Rija'),
          () => goTo(this, 'Title', { again: true }),
        );
      });
    });
  }
}

