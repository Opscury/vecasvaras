import Phaser from 'phaser';
import { cards, paraugsUi, rija } from '../content/paraugs2';
import { Layout, Timing } from '../core/theme';
import { audio } from '../core/audio';
import { flags } from '../core/flags';
import { Narration } from '../ui/Narration';
import { Hotspot } from '../ui/Hotspot';
import { Chrome } from '../ui/Chrome';
import { Painting } from '../ui/Painting';
import { Atmosphere } from '../fx/Atmosphere';
import { makeBlob } from '../fx/textures';
import { fadeIn, goTo } from './transition';
import { GoalLine, ownMark, showCard } from './paraugsUi';

/**
 * Chapter 2 sample, scene one — heating the rija (chapter plan, scene 2).
 *
 * The barn won't warm and the threshers won't wake. Anna puts a bowl of
 * porridge in your hands: in the time of the dead the first food goes to the
 * household gods, the barn god «on the rija oven or behind it» (Šmits 32546,
 * Rundāle). Put it anywhere else and she has something to say about it; two
 * wrong tries and she says where. The rooster can be named Rijnieks on the
 * way — the game's own invention, and marked as such on screen.
 *
 * Positions are read off the placeholder painting (art-src/ch2/
 * rija_placeholder.jpg) and must be re-measured when Anda's painting
 * replaces it.
 */

const OVEN = { x: 560, y: 760, r: 170 } as const;
/** The mouth of the oven, where the fire shows. */
const MOUTH = { x: 600, y: 790 } as const;
const ROOSTER = { x: 1243, y: 765, r: 80 } as const;
const DOOR = { x: 1330, y: 600, w: 230, h: 300 } as const;
const POT = { x: 80, y: 870, r: 90 } as const;
const FLAIL = { x: 175, y: 760, r: 80 } as const;
const SHEAVES = { x: 790, y: 330, w: 760, h: 260 } as const;

type Phase = 'intro' | 'bowl' | 'done';
type Spot = 'door' | 'pot' | 'flail' | 'sheaves';

export class RijaScene extends Phaser.Scene {
  private narration!: Narration;
  private goal!: GoalLine;
  private phase: Phase = 'intro';
  private wrongTries = 0;
  private named = false;
  private fire!: Phaser.GameObjects.Image;

  constructor() {
    super('Ch2Rija');
  }

  create(): void {
    this.phase = 'intro';
    this.wrongTries = 0;
    this.named = false;
    audio.ambient('field');
    audio.bedLevel(0.45);
    fadeIn(this, Timing.fade * 2);
    makeBlob(this);

    const painting = new Painting(this, 'bg-ch2-rija');

    // The fire in the oven mouth: a low, sulking glow until the bowl is set
    // down, then it draws. Tuned against the placeholder painting.
    this.fire = this.add
      .image(MOUTH.x, MOUTH.y, 'fx-blob')
      .setTint(0xff9a3c)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0.18);
    this.fire.setScale(320 / this.fire.width);
    painting.add(this.fire);
    this.tweens.add({ targets: this.fire, alpha: 0.26, duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    if (flags.fx) {
      new Atmosphere(this)
        .drift(painting.root, { scale: 1.03, duration: 60000 })
        .fog({ band: 0.5, height: 260, tint: 0xb9b2cf, alpha: 0.12, speed: 90000, layers: 1 })
        .smoke(MOUTH.x - 30, MOUTH.y - 120, { scale: 0.4, rate: 900, tint: 0x8a8590 });
    }

    this.narration = new Narration(this);
    new Chrome(this, { log: () => this.narration.history });
    this.goal = new GoalLine(this);
    this.input.on('pointerdown', () => this.narration.advance());

    this.makeSpots();

    this.narration.say([...paraugsUi.intro, ...rija.open], () => {
      this.narration.hide();
      this.phase = 'bowl';
      this.goal.set(paraugsUi.goal.bowl);
    });
  }

  private makeSpots(): void {
    new Hotspot(this, { id: 'oven', ...OVEN, label: rija.spot.oven, onClick: () => this.oven() });
    new Hotspot(this, { id: 'rooster', ...ROOSTER, label: rija.spot.rooster, onClick: () => this.rooster() });
    new Hotspot(this, { id: 'door', ...DOOR, label: rija.spot.door, onClick: () => this.elsewhere('door') });
    new Hotspot(this, { id: 'pot', ...POT, label: rija.spot.pot, onClick: () => this.elsewhere('pot') });
    new Hotspot(this, { id: 'flail', ...FLAIL, label: rija.spot.flail, onClick: () => this.elsewhere('flail') });
    new Hotspot(this, { id: 'sheaves', ...SHEAVES, label: rija.spot.sheaves, onClick: () => this.elsewhere('sheaves') });
  }

  /** Anywhere but the oven. Before the bowl, a look; with it, a word from Anna. */
  private elsewhere(spot: Spot): void {
    if (this.phase !== 'bowl' || this.narration.busy) return;
    this.wrongTries++;
    if (this.wrongTries >= 2) {
      this.narration.say([rija.wrong[spot], rija.helpAfterTwo], () => this.narration.hide());
      this.pulseOven();
      return;
    }
    this.narration.flash(rija.wrong[spot]);
  }

  private rooster(): void {
    if (this.phase !== 'bowl' || this.narration.busy) return;
    if (this.named) {
      this.narration.flash(rija.rooster.again);
      return;
    }
    this.narration.ask(rija.rooster.ask, [
      {
        label: rija.rooster.name,
        onPick: () => {
          this.named = true;
          audio.play('cock');
          ownMark(this, Layout.width / 2, Layout.height * 0.3);
          this.narration.say(rija.rooster.named, () => this.narration.hide());
        },
      },
      { label: rija.rooster.leave, onPick: () => this.narration.say([rija.wrong.rooster], () => this.narration.hide()) },
    ]);
  }

  private oven(): void {
    if (this.narration.busy) return;
    if (this.phase !== 'bowl') return;
    this.phase = 'done';
    this.goal.set(null);
    this.narration.say(rija.offer.slice(0, 2), () => {
      // The fire takes.
      this.tweens.killTweensOf(this.fire);
      this.tweens.add({ targets: this.fire, alpha: 0.55, scale: this.fire.scale * 1.5, duration: 1600, ease: 'Sine.easeOut' });
      this.tweens.add({ targets: this.fire, alpha: { from: 0.5, to: 0.62 }, duration: 900, yoyo: true, repeat: -1, delay: 1600 });
      audio.play('gust', { volume: 0.25, rate: 0.7 });
      this.narration.say([rija.offer[2]], () => {
        this.narration.hide();
        showCard(this, cards.rijasDievs, () => {
          this.narration.say([...rija.farmhand, ...rija.morning], () => {
            this.narration.hide();
            goTo(this, 'Ch2Mielasts');
          });
        });
      });
    });
  }

  /** After the hint, the oven breathes once so the eye goes there. */
  private pulseOven(): void {
    this.tweens.add({ targets: this.fire, alpha: 0.45, duration: 500, yoyo: true, repeat: 2 });
  }
}
