import { customPhotoOrder, customCategoryOrder } from './photoOrder';

const modules = import.meta.glob('/public/photos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const rawPhotos = Object.entries(modules).map(([path, url]) => {
  const parts = path.split('/');
  const category = parts[parts.length - 2];
  const fileName = parts[parts.length - 1];
  const title = fileName
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();

  return {
    id: path,
    src: url,
    fileName,
    title,
    category,
    specs: 'LUMIX DC-FZ82D • 20–1200mm',
  };
});

export const photos = [...rawPhotos].sort((a, b) => {
  if (a.category !== b.category) {
    const catA = customCategoryOrder.indexOf(a.category);
    const catB = customCategoryOrder.indexOf(b.category);
    if (catA !== -1 && catB !== -1) return catA - catB;
    if (catA !== -1) return -1;
    if (catB !== -1) return 1;
    return a.category.localeCompare(b.category);
  }

  const orderList = customPhotoOrder[a.category] || [];
  const indexA = orderList.findIndex((name) => name.toLowerCase() === a.fileName.toLowerCase());
  const indexB = orderList.findIndex((name) => name.toLowerCase() === b.fileName.toLowerCase());

  if (indexA !== -1 && indexB !== -1) return indexA - indexB;
  if (indexA !== -1) return -1;
  if (indexB !== -1) return 1;

  return a.fileName.localeCompare(b.fileName, undefined, { numeric: true });
});

const detectedCategories = Array.from(new Set(photos.map((p) => p.category)));

export const categories = [
  'All',
  ...detectedCategories.sort((a, b) => {
    const idxA = customCategoryOrder.indexOf(a);
    const idxB = customCategoryOrder.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  }),
];
