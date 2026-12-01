// Luxury salon & spa gallery. Categories are used for filtering.
// All images are swappable — replace with the salon's own photography.

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'hair', label: 'Hair' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'spa', label: 'Spa' },
  { id: 'salon', label: 'Salon' },
  { id: 'makeup', label: 'Makeup' },
]

export const gallery = [
  { id: 'g1', category: 'hair', title: 'Hair Cutting', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80' },
  { id: 'g2', category: 'hair', title: 'Hair Styling', image: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=80' },
  { id: 'g3', category: 'hair', title: 'Hair Coloring', image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=80' },
  { id: 'g4', category: 'beauty', title: 'Facial Treatment', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80' },
  { id: 'g5', category: 'beauty', title: 'Beauty Care', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80' },
  { id: 'g6', category: 'spa', title: 'Spa Massage', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80' },
  { id: 'g7', category: 'salon', title: 'Salon Interior', image: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80' },
  { id: 'g8', category: 'makeup', title: 'Makeup', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80' },
  { id: 'g9', category: 'makeup', title: 'Bridal Beauty', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80' },
  { id: 'g10', category: 'spa', title: 'Relaxation Therapy', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80' },
  { id: 'g11', category: 'salon', title: 'Styling Station', image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80' },
  { id: 'g12', category: 'beauty', title: 'Glow Facial', image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=80' },
]

export function getGalleryByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return gallery
  return gallery.filter((g) => g.category === categoryId)
}
