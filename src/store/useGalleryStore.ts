import { create } from 'zustand';
import type { GalleryItem, FilterCategory } from '../types/gallery.types';
import { galleryItems } from '../data/gallery';

interface GalleryStore {
  items: GalleryItem[];
  filteredItems: GalleryItem[];
  activeFilter: FilterCategory;
  selectedItem: GalleryItem | null;
  isModalOpen: boolean;
  setFilter: (filter: FilterCategory) => void;
  setSelectedItem: (item: GalleryItem | null) => void;
  openModal: (item: GalleryItem) => void;
  closeModal: () => void;
}

export const useGalleryStore = create<GalleryStore>((set) => ({
  items: galleryItems,
  filteredItems: galleryItems,
  activeFilter: 'todos',
  selectedItem: null,
  isModalOpen: false,
  setFilter: (filter) =>
    set((state) => ({
      activeFilter: filter,
      filteredItems:
        filter === 'todos'
          ? state.items
          : state.items.filter((item) => item.category === filter),
    })),
  setSelectedItem: (item) => set({ selectedItem: item }),
  openModal: (item) => set({ selectedItem: item, isModalOpen: true }),
  closeModal: () => set({ selectedItem: null, isModalOpen: false }),
}));
