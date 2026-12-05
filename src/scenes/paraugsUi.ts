import Phaser from 'phaser';
import { i18n, t, type Loc } from '../core/i18n';
import { Hex, Fonts, Layout, Palette, px, scaled } from '../core/theme';
import { padHit } from '../ui/hit';
import { audio } from '../core/audio';
import { paraugsUi, RECORDS, type Card } from '../content/paraugs2';
import { veluEntry } from '../content/velulaiks';
import { AVOTI_PATH } from '../content/avoti';

/**
 * The few pieces of UI the chapter 2 sample needs that chapter one does not
 * have yet: a goal line in Anna's words, a belief card, a list of what was
 * heard, the content note and the closing sources card.
 *
 * Deliberately small and self-contained. The chapter plan builds the real
 * card mechanic, captions and the «Dzirdēts» log in March 2027; this is the
 * grey-box version of them, enough to play the two sample scenes.
 */

/** Above the narration (500) and the hotspot rings (520–530), under Chrome (900). */
const OVERLAY = 700;

/** A tiny text helper that re-renders on a language switch. */
export function locText(
  scene: Phaser.Scene,
  x: number,
  y: number,
  loc: () => Loc,
  style: Phaser.Types.GameObjects.Text.TextStyle,
): Phaser.GameObjects.Text {
  const txt = scene.add.text(x, y, plain(t(loc())), { fontFamily: Fonts.body, ...style });
  const off = i18n.onChange(() => txt.setText(plain(t(loc()))));
  txt.once(Phaser.GameObjects.Events.DESTROY, off);
  return txt;
}

/** Card lines mark the key word with **…**; this sample just drops the marks. */
const plain = (s: string): string => s.replace(/\*\*/g, '');

/**
 * The goal line, top left, in Anna's words. Always there while something is
 * to be done, so a player who looked away can find their place.
 */
export class GoalLine {
  private txt: Phaser.GameObjects.Text;
  private plate: Phaser.GameObjects.Graphics;
  private loc: Loc | null = null;
  private off: () => void;

  constructor(private scene: Phaser.Scene) {
    this.plate = scene.add.graphics().setDepth(480);
    this.txt = scene.add
      .text(scaled(40), scaled(100), '', {
        fontFamily: Fonts.body,
        fontSize: px(24),
        color: Hex.parchment,
        fontStyle: 'italic',
        wordWrap: { width: Layout.width * 0.46 },
      })
      .setDepth(481);
    this.off = i18n.onChange(() => this.draw());
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.off());
  }

  set(loc: Loc | null): void {
    this.loc = loc;
    this.draw();
    if (loc) {
      this.txt.setAlpha(0);
      this.scene.tweens.add({ targets: [this.txt, this.plate], alpha: 1, duration: 500 });
    }
  }

  private draw(): void {
    this.plate.clear();
    if (!this.loc) {
      this.txt.setText('');
      return;
    }
    this.txt.setText(t(this.loc));
    const pad = scaled(16);
    this.plate.fillStyle(Palette.ink, 0.72);
    this.plate.fillRoundedRect(this.txt.x - pad, this.txt.y - pad * 0.7, this.txt.width + pad * 2, this.txt.height + pad * 1.4, 10);
  }
}

/** A plain button in the sample's style. */
export function button(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: () => Loc,
  onPress: () => void,
  o: { primary?: boolean; depth?: number; size?: number } = {},
): Phaser.GameObjects.Text {
  const idle = o.primary ? Hex.rye : Hex.parchmentDim;
  const txt = locText(scene, x, y, label, {
    fontSize: px(o.size ?? (o.primary ? 28 : 24)),
    color: idle,
    backgroundColor: o.primary ? 'rgba(107,88,66,0.6)' : 'rgba(20,22,26,0.7)',
    padding: { x: scaled(24), y: scaled(12) },
  })
    .setOrigin(0.5)
    .setDepth(o.depth ?? OVERLAY + 20);
  const place = padHit(txt, 200, 64);
  const off = i18n.onChange(() => place());
  txt.once(Phaser.GameObjects.Events.DESTROY, off);
  txt.on('pointerover', () => txt.setColor(Hex.ryeBright));
  txt.on('pointerout', () => txt.setColor(idle));
  txt.on(
    'pointerdown',
    (_p: Phaser.Input.Pointer, _x: number, _y: number, ev: Phaser.Types.Input.EventData) => {
      ev?.stopPropagation?.();
      onPress();
    },
  );
  return txt;
}

/** A dark sheet over the frame, with things on it, that closes as one. */
function sheet(scene: Phaser.Scene, alpha = 0.86): { root: Phaser.GameObjects.Container; close: (then?: () => void) => void } {
  const { width, height } = Layout;
  const root = scene.add.container(0, 0).setDepth(OVERLAY).setAlpha(0);
  const veil = scene.add.rectangle(width / 2, height / 2, width, height, Palette.ink, alpha).setInteractive();
  // The veil eats clicks, so nothing underneath answers while a sheet is up.
  veil.on('pointerdown', (_p: unknown, _x: number, _y: number, ev: Phaser.Types.Input.EventData) => ev?.stopPropagation?.());
  root.add(veil);
  scene.tweens.add({ targets: root, alpha: 1, duration: 400, ease: 'Sine.easeOut' });
  let closing = false;
  const close = (then?: () => void) => {
    if (closing) return;
    closing = true;
    scene.tweens.add({
      targets: root,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        root.destroy();
        then?.();
      },
    });
  };
  return { root, close };
}

/** A belief card: what the old folk believed, in a villager's voice, with the record number. */
export function showCard(scene: Phaser.Scene, card: Card, then: () => void): void {
  const { width, height } = Layout;
  const { root, close } = sheet(scene, 0.6);
  const w = Math.min(width * 0.62, scaled(980));
  const panel = scene.add.graphics();
  root.add(panel);
  const head = locText(scene, width / 2, 0, () => card.title, { fontSize: px(34), color: Hex.rye }).setOrigin(0.5, 0);
  const body = locText(scene, width / 2, 0, () => card.line, {
    fontSize: px(27),
    color: Hex.parchment,
    align: 'center',
    wordWrap: { width: w - scaled(80) },
    lineSpacing: scaled(8),
  }).setOrigin(0.5, 0);
  const cite = locText(
    scene,
    width / 2,
    0,
    () => ({ lv: `P. Šmits, «Latviešu tautas ticējumi», Nr. ${card.rec}`, en: `P. Šmits, Latvian Folk Beliefs, no. ${card.rec}` }),
    { fontSize: px(19), color: Hex.parchmentDim, fontStyle: 'italic', align: 'center', wordWrap: { width: w - scaled(80) } },
  ).setOrigin(0.5, 0);
  const go = button(scene, width / 2, 0, () => paraugsUi.contentGo, () => close(then), { primary: true });
  root.add([head, body, cite, go]);
  const layout = () => {
    const gap = scaled(26);
    const total = head.height + body.height + cite.height + go.height + gap * 4;
    let y = height / 2 - total / 2;
    head.setY(y);
    y += head.height + gap;
    body.setY(y);
    y += body.height + gap;
    cite.setY(y);
    y += cite.height + gap * 1.4;
    go.setY(y + go.height / 2);
    panel.clear();
    panel.fillStyle(Palette.inkSoft, 0.96).fillRoundedRect(width / 2 - w / 2, height / 2 - total / 2 - gap * 1.4, w, total + gap * 2.8, 14);
    panel.lineStyle(2, Palette.rye, 0.6).strokeRoundedRect(width / 2 - w / 2, height / 2 - total / 2 - gap * 1.4, w, total + gap * 2.8, 14);
  };
  layout();
  const off = i18n.onChange(layout);
  root.once(Phaser.GameObjects.Events.DESTROY, off);
  audio.play('paper');
}

/** A short note that says something is the game's own invention, not tradition. */
export function ownMark(scene: Phaser.Scene, x: number, y: number, text: Loc = paraugsUi.ownMark): void {
  const note = locText(scene, x, y, () => text, {
    fontSize: px(19),
    align: 'center',
    wordWrap: { width: Layout.width * 0.6 },
    color: Hex.parchmentDim,
    fontStyle: 'italic',
    backgroundColor: 'rgba(20,22,26,0.75)',
    padding: { x: scaled(14), y: scaled(8) },
  })
    .setOrigin(0.5)
    .setDepth(OVERLAY - 10)
    .setAlpha(0);
  scene.tweens.add({ targets: note, alpha: 1, duration: 500, yoyo: true, hold: 5000, onComplete: () => note.destroy() });
}

/** The content note, before the feast. Nothing starts until it is read. */
export function contentNote(scene: Phaser.Scene, then: () => void): void {
  const { width, height } = Layout;
  const { root, close } = sheet(scene, 0.94);
  const body = locText(scene, width / 2, height * 0.42, () => paraugsUi.contentNote, {
    fontSize: px(30),
    color: Hex.parchment,
    align: 'center',
    wordWrap: { width: width * 0.62 },
    lineSpacing: scaled(10),
  }).setOrigin(0.5);
  const go = button(scene, width / 2, height * 0.72, () => paraugsUi.contentGo, () => close(then), { primary: true });
  root.add([body, go]);
}

/** «Dzirdēts»: every clue line heard so far, to read again. */
export function heardSheet(scene: Phaser.Scene, lines: readonly Loc[]): void {
  const { width, height } = Layout;
  const { root, close } = sheet(scene, 0.92);
  const head = locText(scene, width / 2, height * 0.08, () => paraugsUi.heard, { fontSize: px(34), color: Hex.rye }).setOrigin(0.5, 0);
  const list = locText(
    scene,
    width / 2,
    height * 0.08 + scaled(70),
    () => ({ lv: lines.map((l) => l.lv).join('\n'), en: lines.map((l) => l.en).join('\n') }),
    { fontSize: px(24), color: Hex.parchment, wordWrap: { width: width * 0.78 }, lineSpacing: scaled(12) },
  ).setOrigin(0.5, 0);
  const hint = locText(scene, width / 2, height - scaled(40), () => paraugsUi.heardClose, {
    fontSize: px(19),
    color: Hex.parchmentDim,
    fontStyle: 'italic',
  }).setOrigin(0.5, 1);
  root.add([head, list, hint]);
  // Shrink the list's type if it would run off the bottom (phone type size).
  const fit = () => {
    let size = parseInt(String(list.style.fontSize), 10);
    while (list.y + list.height > height - scaled(80) && size > 14) {
      size -= 1;
      list.setFontSize(size);
    }
  };
  fit();
  const veil = root.list[0] as Phaser.GameObjects.Rectangle;
  veil.on('pointerdown', () => close());
  const off = i18n.onChange(fit);
  root.once(Phaser.GameObjects.Events.DESTROY, off);
  audio.play('paper');
}

/**
 * The end of the sample: what it stands on, record by record, read from
 * velulaiks.ts, and the ways on.
 */
export function sourcesSheet(scene: Phaser.Scene, end: Loc, again: () => void, back: () => void): void {
  const { width, height } = Layout;
  const { root } = sheet(scene, 0.94);
  const endTxt = locText(scene, width / 2, height * 0.11, () => end, {
    fontSize: px(24),
    color: Hex.parchmentDim,
    fontStyle: 'italic',
    align: 'center',
    wordWrap: { width: width * 0.66 },
  }).setOrigin(0.5, 0);
  const head = locText(scene, width / 2, 0, () => paraugsUi.sourcesHeading, { fontSize: px(32), color: Hex.rye }).setOrigin(0.5, 0);
  const rows = RECORDS.map((no) => veluEntry(no));
  const list = locText(
    scene,
    width / 2,
    0,
    () => ({
      lv: rows.map((r) => `Nr. ${r.no} · ${r.place} · ${r.title.lv}`).join('\n'),
      en: rows.map((r) => `No. ${r.no} · ${r.place} · ${r.title.en}`).join('\n'),
    }),
    { fontSize: px(22), color: Hex.parchment, align: 'center', wordWrap: { width: width * 0.8 }, lineSpacing: scaled(8) },
  ).setOrigin(0.5, 0);
  const note = locText(scene, width / 2, 0, () => paraugsUi.sourcesNote, {
    fontSize: px(21),
    color: Hex.parchmentDim,
    fontStyle: 'italic',
    align: 'center',
    wordWrap: { width: width * 0.78 },
  }).setOrigin(0.5, 0);
  const y = height - scaled(70);
  const bAgain = button(scene, width * 0.3, y, () => paraugsUi.again, again);
  const bAvoti = button(scene, width * 0.5, y, () => ({ lv: 'Avoti', en: 'Sources' }), () => {
    try {
      window.open(AVOTI_PATH, '_blank', 'noopener');
    } catch {
      /* nothing to do */
    }
  });
  const bBack = button(scene, width * 0.7, y, () => paraugsUi.back, back, { primary: true });
  root.add([endTxt, head, list, note, bAgain, bAvoti, bBack]);
  const layout = () => {
    const gap = scaled(22);
    head.setY(endTxt.y + endTxt.height + gap * 1.5);
    list.setY(head.y + head.height + gap);
    let size = parseInt(String(list.style.fontSize), 10);
    const room = () => y - scaled(60) - note.height - gap * 2;
    while (list.y + list.height > room() && size > 13) {
      size -= 1;
      list.setFontSize(size);
    }
    note.setY(list.y + list.height + gap);
  };
  layout();
  const off = i18n.onChange(layout);
  root.once(Phaser.GameObjects.Events.DESTROY, off);
}
