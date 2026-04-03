export interface GalleryItem {
  id: string;
  name: string;
  category: 'liso' | 'ondulado' | 'cacheado' | 'crespo' | 'barba';
  image: string;
  description: string;
  popularity: number;
}

export type FilterCategory = 'todos' | GalleryItem['category'];
