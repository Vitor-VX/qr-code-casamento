import {existsSync} from 'node:fs';

// Media is supplied locally so builds work on Windows and without a remote bundle.
const video = 'public/videos/miradas-remotion-boda-1080.mp4';
if (!existsSync(video)) {
  console.warn('Falta '+video+'. Coloca tu video autorizado en public/videos antes de publicar.');
}
