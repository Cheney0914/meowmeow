export type CatPhoto = {
  id: string;
  catId: string;
  src: string;
  caption: string;
  date: string;
  observedAt?: string;
  location?: string;
  note?: string;
  thumbnailFit?: "contain" | "cover";
  uploaded?: boolean;
};

// Add verified field observations here only after their image assets are placed
// in public/cats/{catId}/. Keeping this empty prevents invented imagery.
export const catGallery: CatPhoto[] = [];

export function getCatPhotos(catId: string) {
  return catGallery.filter((photo) => photo.catId === catId);
}
