import Phaser from 'phaser';
import { Layout, Palette } from './core/theme';
import { i18n } from './core/i18n';
import { audio } from './core/audio';
import { state } from './core/state';
import { bag } from './core/inventory';
import { lore } from './core/lore';
import { BootScene } from './scenes/BootScene';
import { TitleScene } from './scenes/TitleScene';
import { IntroScene } from './scenes/IntroScene';
import { VillageScene } from './scenes/VillageScene';
import { JumisScene } from './scenes/JumisScene';
import { VelnsScene } from './scenes/VelnsScene';
import { OutroScene } from './scenes/OutroScene';
import { StreamScene } from './scenes/StreamScene';
import { attachQuality, bootWidth } from './core/quality';
import { RijaScene } from './scenes/RijaScene';
import { MielastsScene } from './scenes/MielastsScene';

document.documentElement.lang = i18n.lang;

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: Palette.ink,
  // Drawn at the size it is shown; the cameras zoom the 1920x1080 stage into it.
  width: bootWidth(),
  height: Math.round((bootWidth() * Layout.height) / Layout.width),
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    antialias: true,
    roundPixels: false,
  },
  // Phaser stops trusting frame times past 1/minFps and replays an old 16 ms
  // delta instead, so below 5 fps (its default) the whole game clock slowed to a
  // crawl: a card that waits 0.7 s before taking a tap waited ten. A slow PC
  // should get choppy frames, not slow motion.
  fps: { min: 2 },
  scene: [BootScene, TitleScene, IntroScene, VillageScene, JumisScene, VelnsScene, OutroScene, StreamScene, RijaScene, MielastsScene],
});

audio.attach(game);
attachQuality(game);

// Where the browser allows it (an installed app, fullscreen), keep a phone
// sideways. Everywhere else the call rejects, which is fine: the CSS gate in
// index.html already asks the player to turn the device.
window.addEventListener(
  'pointerdown',
  () => {
    // Browsers refuse to make a sound before a real gesture. This is the
    // first one the page gets, so it is where the ambient bed can start.
    audio.unlock();
    const orientation = screen.orientation as unknown as { lock?: (o: string) => Promise<void> } | undefined;
    orientation?.lock?.('landscape').catch(() => {});
  },
  { once: true },
);

// Handy for debugging and for automated playtests: the game, and the run it is
// playing, so a smoke test can set up a moment without playing up to it.
(window as unknown as { __game: Phaser.Game }).__game = game;
(window as unknown as { __vv: object }).__vv = { state, bag, lore, audio };
