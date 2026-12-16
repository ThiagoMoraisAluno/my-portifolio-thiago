import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

const force = process.argv.includes('--force');

const images = [
  { file: 'content/projects/projeto-exemplo/cover.png', w: 1600, h: 1200, bg: '#5413ed', label: 'Projeto exemplo' },
  { file: 'content/projects/projeto-exemplo/gallery-1.png', w: 1600, h: 1000, bg: '#1f1f24', label: 'Tela inicial' },
  { file: 'content/projects/projeto-exemplo/gallery-2.png', w: 1600, h: 1000, bg: '#26262c', label: 'Painel administrativo' },
  { file: 'public/images/avatar.png', w: 400, h: 400, bg: '#8aed13', label: 'TM', dark: true },
  { file: 'public/images/about.png', w: 800, h: 1000, bg: '#8aed13', label: 'Sua foto aqui', dark: true },
  { file: 'public/og.png', w: 1200, h: 630, bg: '#131315', label: 'Thiago Morais' },
];

for (const { file, w, h, bg, label, dark } of images) {
  if (existsSync(file) && !force) {
    console.log(`skip ${file} (já existe)`);
    continue;
  }
  const fontSize = Math.round(Math.min(w, h) / 8);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Arial, sans-serif" font-weight="700" font-size="${fontSize}"
      fill="${dark ? '#131315' : '#fafafa'}">${label}</text>
  </svg>`;
  await mkdir(dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(file);
  console.log(`ok ${file}`);
}
