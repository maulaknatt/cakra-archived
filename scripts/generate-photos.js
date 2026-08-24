import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const photosDir = path.join(__dirname, '..', 'public', 'photos');
const outputFile = path.join(__dirname, '..', 'src', 'data', 'photos.ts');

if (!fs.existsSync(photosDir)) {
  fs.mkdirSync(photosDir, { recursive: true });
}

// Read image files from public/photos/
const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.HEIC'];
let files = fs.readdirSync(photosDir).filter(file => {
  const ext = path.extname(file).toLowerCase();
  return allowedExtensions.includes(ext);
});

console.log(`📸 Ditemukan ${files.length} foto di folder public/photos/`);

// Fisher-Yates Shuffle Algorithm for randomizing photo order
for (let i = files.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [files[i], files[j]] = [files[j], files[i]];
}

const sizes = ['small', 'medium', 'large', 'tall', 'wide'];

const photoEntries = files.map((file, index) => {
  const cleanName = path.parse(file).name.replace(/[-_]/g, ' ');
  const size = sizes[Math.floor(Math.random() * sizes.length)];
  const rot = Math.floor(Math.random() * 20) - 10; // -10 to +10 deg

  return `  {
    id: ${index + 1},
    src: "/photos/${file}",
    title: "Dokumentasi ${cleanName}",
    event: "17 Agustus 2026",
    eventSlug: "17-agustus-2026",
    date: "17 Agustus 2026",
    location: "Area Kegiatan Cakra",
    category: "17an",
    size: "${size}",
    rotation: ${rot},
    description: "Dokumentasi momen perayaan dan kebersamaan Cakra."
  }`;
});

const content = `import type { Photo } from '../types/photo';

export const photosData: Photo[] = [
${photoEntries.join(',\n')}
];
`;

fs.writeFileSync(outputFile, content, 'utf8');
console.log(`🎲 Berhasil mengacak & membuat data untuk ${files.length} foto di src/data/photos.ts!`);
