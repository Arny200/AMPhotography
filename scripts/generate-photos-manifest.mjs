import fs from 'fs';
import path from 'path';

const imageExts = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const photosRoot = path.resolve(process.cwd(), 'public', 'photos');
const outFile = path.resolve(process.cwd(), 'src', 'data', 'photosManifest.js');

const items = [];
if (fs.existsSync(photosRoot)) {
  const categories = fs.readdirSync(photosRoot, { withFileTypes: true });
  for (const dirent of categories) {
    if (!dirent.isDirectory()) continue;
    const category = dirent.name;
    const categoryDir = path.join(photosRoot, category);
    const files = fs.readdirSync(categoryDir, { withFileTypes: true });

    for (const file of files) {
      if (!file.isFile()) continue;
      const ext = path.extname(file.name).toLowerCase();
      if (!imageExts.has(ext)) continue;

      items.push({
        category,
        fileName: file.name,
        src: `/photos/${encodeURIComponent(category)}/${encodeURIComponent(file.name)}`,
      });
    }
  }
}

const nextContent = `export const manifestPhotos = ${JSON.stringify(items, null, 2)};\n`;
const prevContent = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
if (prevContent !== nextContent) {
  fs.writeFileSync(outFile, nextContent, 'utf8');
}
