// ------------------------------------------------------------------
// SAMPLE testimonials for the review section.
// These are clearly-labelled demo reviews, not genuine customer
// reviews. Replace them with real feedback when available.
// ------------------------------------------------------------------

export const reviews = [
  {
    id: 'r1',
    name: 'Sample Customer',
    initials: 'SC',
    rating: 5,
    date: '2026-11-20',
    service: 'Hair Styling',
    comment:
      'A relaxing and premium experience from start to finish. The styling team really listens and the result was exactly what I wanted.',
  },
  {
    id: 'r2',
    name: 'Sample Customer',
    initials: 'SC',
    rating: 5,
    date: '2026-11-11',
    service: 'Facial',
    comment:
      'Lovely ambience and attentive staff. My skin felt fresh and glowing for days after the facial.',
  },
  {
    id: 'r3',
    name: 'Sample Customer',
    initials: 'SC',
    rating: 4,
    date: '2026-10-30',
    service: 'Spa Massage',
    comment:
      'The massage was deeply relaxing and the therapist was professional throughout. Will definitely return.',
  },
  {
    id: 'r4',
    name: 'Sample Customer',
    initials: 'SC',
    rating: 5,
    date: '2026-10-18',
    service: 'Bridal Makeup',
    comment:
      'Felt absolutely beautiful on my big day. The makeup lasted from morning to midnight without a touch-up.',
  },
  {
    id: 'r5',
    name: 'Sample Customer',
    initials: 'SC',
    rating: 5,
    date: '2026-10-06',
    service: "Men's Grooming",
    comment:
      'Clean, professional and efficient. The beard styling was sharp and the whole visit felt premium.',
  },
]

export function averageRating() {
  if (!reviews.length) return 0
  const total = reviews.reduce((sum, r) => sum + r.rating, 0)
  return (total / reviews.length).toFixed(1)
}

export function ratingCount() {
  return reviews.length
}
