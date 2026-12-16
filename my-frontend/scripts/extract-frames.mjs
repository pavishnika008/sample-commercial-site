import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ffmpegPath = require('ffmpeg-static');

const inputVideo =
  process.argv[2] ||
  path.resolve(process.cwd(), 'assets-src/halden-sequence.mp4');

if (!fs.existsSync(inputVideo)) {
  console.error(`Input video not found: ${inputVideo}`);
  console.error('Usage: node scripts/extract-frames.mjs <path-to-video.mp4>');
  process.exit(1);
}

const desktopDir = path.resolve(process.cwd(), 'public/frames/desktop');
const mobileDir = path.resolve(process.cwd(), 'public/frames/mobile');

fs.mkdirSync(desktopDir, { recursive: true });
fs.mkdirSync(mobileDir, { recursive: true });

const run = (label, args) => {
  console.log(`\n[extract-frames] ${label}...`);
  const result = spawnSync(ffmpegPath, args, { stdio: 'inherit' });
  if (result.status !== 0) {
    console.error(`[extract-frames] Failed: ${label}`);
    process.exit(result.status ?? 1);
  }
};

run('Extracting 240 desktop WebP frames (1280x720 @ 24fps)', [
  '-y',
  '-i',
  inputVideo,
  '-vf',
  'fps=24,scale=1280:720:flags=lanczos',
  '-frames:v',
  '240',
  '-c:v',
  'libwebp',
  '-quality',
  '84',
  '-preset',
  'photo',
  path.join(desktopDir, 'frame_%04d.webp'),
]);

run('Extracting 120 mobile WebP frames (854x480 @ 12fps)', [
  '-y',
  '-i',
  inputVideo,
  '-vf',
  'fps=12,scale=854:480:flags=lanczos',
  '-frames:v',
  '120',
  '-c:v',
  'libwebp',
  '-quality',
  '76',
  '-preset',
  'photo',
  path.join(mobileDir, 'frame_%04d.webp'),
]);

const desktopCount = fs.readdirSync(desktopDir).filter((f) => f.endsWith('.webp')).length;
const mobileCount = fs.readdirSync(mobileDir).filter((f) => f.endsWith('.webp')).length;
console.log(`\nDone! Desktop frames: ${desktopCount}, Mobile frames: ${mobileCount}`);
