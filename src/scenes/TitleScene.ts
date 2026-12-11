import { applyGrade } from '../fx/GradePipeline';
import Phaser from 'phaser';
import { t, i18n } from '../core/i18n';
import { ui } from '../content/script';
import { state } from '../core/state';
import { bag } from '../core/inventory';
import { Hex, Fonts, Layout, Palette, Compact, px, scaled } from '../core/theme';
import { Chrome } from '../ui/Chrome';
import { Atmosphere } from '../fx/Atmosphere';
import { padHit } from '../ui/hit';
import { ignoreKey, isAdvanceKey, markHandled } from '../ui/keys';
import { fadeIn, goTo, isLeaving } from './transition';
import { audio } from '../core/audio';
import { AVOTI_PATH } from '../content/avoti';
import { HeroPick } from '../ui/HeroPick';
import { track } from '../core/track';

/** The page that says what the game is and who makes it. */
const ABOUT_PATH = './par/';

/**
 * The menu sits above every atmospheric layer. Without this the fog sheets
 * (depth 8+, SCREEN blend) and the drifting motes (depth 60) were drawn over
 * the title and washed it out to almost nothing against the pale sky — the
 * dark wash meant to back the text was underneath the very mist it was there
 * to cut through. Chrome is at 900, so the menu goes between.
 */
const MENU_DEPTH = 300;

export class TitleScene extends Phaser.Scene {
  /** The who-are-you card is up. */
  private picking = false;

  constructor() {
    super('Title');
  }

  create(data?: { again?: boolean }): void {
    this.picking = false;
    if (data?.again) fadeIn(this);
    // One ambient channel for the whole game; this cross-fades from whatever
    // the last scene was playing.
    audio.ambient('village');

    const { width, height } = Layout;
    const bg = this.add.image(width / 2, height / 2, 'bg-title').setDisplaySize(width, height);
    applyGrade(bg);

    // The menu is the first thing anyone sees, and a still menu says "slideshow"
    // before a single line of the game has been read. Mist rolling through the
    // spruces at two speeds, a slow push toward the stone, and the odd bird.
    new Atmosphere(this)
      .drift(bg, { scale: 1.035, duration: 52000, x: -12 })
      .fog({ band: 0.66, height: 380, tint: 0xdfe7ec, alpha: 0.34, speed: 60000, layers: 3 })
      .fog({ band: 0.34, height: 300, tint: 0xcfdae2, alpha: 0.22, speed: 90000, layers: 2 })
      .motes({ tint: 0xe4eef4, count: 34, driftX: 16, scale: 0.17, alpha: 0.55, band: [0.3, 0.92] })
      .birds({ band: [0.07, 0.2], every: [8000, 18000], tint: 0x23282c })
      .breathe({ amount: 0.05, duration: 26000 });

    // A soft dark wash that ramps in from the middle, so the title reads over
    // the forest without a visible seam cutting across the painting.
    const wash = this.add.graphics().setDepth(MENU_DEPTH);
    wash.fillGradientStyle(Palette.ink, Palette.ink, Palette.ink, Palette.ink, 0, 0.78, 0, 0.78);
    wash.fillRect(width * 0.3, 0, width * 0.7, height);

    const titleX = width * 0.72;

    const title = this.add
      .text(titleX, height * 0.36, 'SENCIEMS', {
        fontFamily: Fonts.display,
        fontSize: Compact ? '112px' : '96px',
        color: Hex.parchment,
      })
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);
    title.setLetterSpacing?.(10);
    // The sky behind the right-hand third is the brightest thing in the
    // painting. A soft shadow under the serifs keeps the edges from dissolving
    // into it wherever the mist happens to thin out.
    title.setShadow(0, 4, '#0b0d10', 18, false, true);

    const rule = this.add.graphics().setDepth(MENU_DEPTH + 1);
    rule.lineStyle(2, Palette.rye, 0.8);
    rule.lineBetween(titleX - 200, height * 0.36 + 76, titleX + 200, height * 0.36 + 76);
    rule.setAlpha(0);

    const sub = this.add
      .text(titleX, height * 0.36 + 116, t(ui.subtitle), {
        fontFamily: Fonts.body,
        fontSize: px(26),
        color: Hex.parchmentDim,
      })
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);

    // Which chapter this is and how long it takes: a stranger sent the link
    // should know what they are agreeing to before the first click.
    const chapter = this.add
      .text(titleX, height * 0.36 + 116 + scaled(46), t(ui.chapter), {
        fontFamily: Fonts.body,
        fontSize: px(21),
        color: Hex.parchmentDim,
        fontStyle: 'italic',
      })
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);

    // Only a run in progress offers Continue and Start over. A finished run is
    // not something to continue: after the ending, the way on is a fresh one.
    const run = state.get();
    const hasRun = run.introSeen && !run.outroSeen;
    const startLabel = hasRun ? ui.resume : run.outroSeen ? ui.restart : ui.begin;

    const start = this.add
      .text(titleX, height * 0.62, t(startLabel), {
        fontFamily: Fonts.body,
        fontSize: px(34),
        color: Hex.rye,
      })
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);

    const placeStart = padHit(start, 360, 64);

    let restart: Phaser.GameObjects.Text | null = null;
    let placeRestart: (() => void) | null = null;
    if (hasRun) {
      restart = this.add
        .text(titleX, height * 0.62 + scaled(70), t(ui.restart), {
          fontFamily: Fonts.body,
          fontSize: px(22),
          color: Hex.parchmentDim,
        })
        .setOrigin(0.5)
        .setAlpha(0)
        .setDepth(MENU_DEPTH + 1);
      placeRestart = padHit(restart, 360, 56);
    }

    // The menu, as a list the keyboard can walk: arrows or Tab move, Enter or
    // Space picks. The pointer and the keyboard share one highlight.
    const menu: Array<{ txt: Phaser.GameObjects.Text; idle: string; lit: string; act: () => void }> = [
      { txt: start, idle: Hex.rye, lit: Hex.ryeBright, act: () => this.begin() },
    ];
    if (restart) {
      menu.push({
        txt: restart,
        idle: Hex.parchmentDim,
        lit: Hex.parchment,
        act: () => {
          // Not while Continue is already fading the menu out.
          if (isLeaving(this)) return;
          state.reset();
          // Through the ink like every other change of place, not a hard cut
          // to a rebuilt menu.
          goTo(this, 'Title', { again: true });
        },
      });
    }
    let focus = -1;
    const paint = () => menu.forEach((m, i) => m.txt.setColor(i === focus ? m.lit : m.idle));
    menu.forEach((m, i) => {
      m.txt.on('pointerover', () => {
        focus = i;
        paint();
      });
      m.txt.on('pointerout', () => {
        focus = -1;
        paint();
      });
      m.txt.on('pointerdown', () => m.act());
    });
    this.input.keyboard?.on('keydown', (ev: KeyboardEvent) => {
      if (ignoreKey(this, ev)) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp' || ev.key === 'Tab') {
        ev.preventDefault();
        const dir = ev.key === 'ArrowUp' || (ev.key === 'Tab' && ev.shiftKey) ? -1 : 1;
        focus = focus === -1 ? 0 : (focus + dir + menu.length) % menu.length;
        paint();
        markHandled(ev);
      } else if (isAdvanceKey(ev)) {
        markHandled(ev);
        menu[Math.max(0, focus)].act();
      }
    });

    // «Avoti»: small, in the corner, for the reader who wants to check the
    // folklore without playing to the back of the beliefs book. Opens the
    // standalone sources page in a new tab; not part of the keyboard menu.
    const sources = this.add
      .text(width - scaled(36), height - scaled(30), t(ui.sources), {
        fontFamily: Fonts.body,
        fontSize: px(20),
        color: Hex.parchmentDim,
      })
      .setOrigin(1, 1)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);
    const placeSources = padHit(sources, 160, 56);
    sources.on('pointerover', () => sources.setColor(Hex.parchment));
    sources.on('pointerout', () => sources.setColor(Hex.parchmentDim));
    // On pointerup, so the browser counts it as the player's own click.
    sources.on('pointerup', () => {
      track('avoti-opened', { from: 'title' });
      try {
        window.open(AVOTI_PATH, '_blank', 'noopener');
      } catch {
        /* nothing to do */
      }
    });

    // «Par spēli», beside it: what this is, who makes it, what comes next.
    const about = this.add
      .text(0, height - scaled(30), t(ui.about), {
        fontFamily: Fonts.body,
        fontSize: px(20),
        color: Hex.parchmentDim,
      })
      .setOrigin(1, 1)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);
    const hitAbout = padHit(about, 160, 56);
    const placeAbout = () => {
      about.setX(sources.x - sources.width - scaled(48));
      hitAbout();
    };
    placeAbout();
    about.on('pointerover', () => about.setColor(Hex.parchment));
    about.on('pointerout', () => about.setColor(Hex.parchmentDim));
    about.on('pointerup', () => {
      try {
        window.open(ABOUT_PATH, '_blank', 'noopener');
      } catch {
        /* nothing to do */
      }
    });

    // What chapter one is, said where everyone passes, in the same words as
    // /par/ and «Avoti».
    const proto = this.add
      .text(titleX, height * 0.62 + scaled(hasRun ? 150 : 110), t(ui.proto), {
        fontFamily: Fonts.body,
        fontSize: px(18),
        color: Hex.parchmentDim,
        align: 'center',
        wordWrap: { width: width * 0.4 },
      })
      .setOrigin(0.5, 0)
      .setAlpha(0)
      .setDepth(MENU_DEPTH + 1);

    const targets = [title, rule, sub, chapter, start, sources, about, proto, ...(restart ? [restart] : [])];
    this.tweens.add({ targets, alpha: 1, duration: 900, delay: 250, ease: 'Sine.easeOut' });

    new Chrome(this);

    const off = i18n.onChange(() => {
      sub.setText(t(ui.subtitle));
      start.setText(t(startLabel));
      placeStart();
      restart?.setText(t(ui.restart));
      placeRestart?.();
      sources.setText(t(ui.sources));
      placeSources();
      chapter.setText(t(ui.chapter));
      about.setText(t(ui.about));
      placeAbout();
      proto.setText(t(ui.proto));
    });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, off);
  }

  private begin(): void {
    if (isLeaving(this)) return;
    // No waiting here any more: the art streams in the background, and if the
    // first scene's pictures are not in yet the ink waits for them with a
    // percentage (see StreamScene). A button that does nothing when pressed
    // was the bug.
    // After the ending, the way on is a fresh run, not a walk back into the old one.
    if (state.get().outroSeen) state.reset();
    // A new run starts with who the player is.
    if (!state.get().heroChosen) {
      if (this.picking) return;
      this.picking = true;
      new HeroPick(
        this,
        () => goTo(this, this.resumeTarget()),
        () => (this.picking = false),
      );
      return;
    }
    goTo(this, this.resumeTarget());
  }

  /**
   * Where Continue puts the player. An encounter is resumed from its opening
   * card — nobody wants to come back mid-riddle — and only while it is still
   * unresolved and the player still carries what it takes to be there.
   */
  private resumeTarget(): string {
    const run = state.get();
    if (!run.introSeen) return 'Intro';
    if (run.scene === 'Jumis' && run.jumis === 'none' && bag.has('sickle')) return 'Jumis';
    if (run.scene === 'Velns' && run.velns === 'none' && bag.has('bread')) return 'Velns';
    return 'Village';
  }
}
