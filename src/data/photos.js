// Automatically scans all subfolders inside public/photos/
const imageModules = import.meta.glob('/public/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}');

const folderSet = new Set();
const generatedPhotos = [];
let idCounter = 1;

for (const path of Object.keys(imageModules)) {
  // Remove '/public' so the browser can load '/photos/CategoryName/image.jpg'
  const cleanSrc = path.replace('/public', '');
  const parts = cleanSrc.split('/'); // ["", "photos", "CategoryName", "filename.jpg"]

  const category = parts.length >= 4 ? parts[2] : 'Uncategorized';
  const rawFileName = parts[parts.length - 1];

  // Turns "boeing_737_landing.jpg" into "Boeing 737 Landing"
  const cleanTitle = rawFileName
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  folderSet.add(category);

  generatedPhotos.push({
    id: idCounter++,
    src: cleanSrc,
    title: cleanTitle,
    category: category,
    specs: "Lumix DC-FZ82D",
  });
}

export const photos = generatedPhotos;
export const categories = ["All", ...Array.from(folderSet).sort()];
