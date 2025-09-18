export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const poets = [
    {
      id: 'thiruvalluvar',
      name: 'திருவள்ளுவர்',
      englishName: 'Thiruvalluvar',
      period: 'c. 1st century BCE – 2nd century CE',
      categories: ['classical', 'ethics', 'didactic'],
      description: 'Author of the Tirukkural, a foundational work of Tamil literature.',
    },
    {
      id: 'kambar',
      name: 'கம்பர்',
      englishName: 'Kambar',
      period: '12th century CE',
      categories: ['medieval', 'epic', 'devotional'],
      description: 'Renowned for Kamba Ramayanam, an epic retelling of the Ramayana in Tamil.',
    },
    {
      id: 'avvaiyar',
      name: 'ஔவையார்',
      englishName: 'Avvaiyar',
      period: 'Multiple periods (classical/medieval)',
      categories: ['classical', 'didactic', 'children'],
      description: 'Legendary poetess known for moral aphorisms and children’s literature.',
    },
    {
      id: 'bharathi',
      name: 'சுப்பிரமணிய பாரதியார்',
      englishName: 'Subramania Bharathi',
      period: '1882–1921',
      categories: ['modern', 'nationalism', 'reform', 'devotional'],
      description: 'Modern Tamil poet famed for revolutionary and devotional poetry.',
    },
    {
      id: 'bharathidasan',
      name: 'பாரதிதாசன்',
      englishName: 'Bharathidasan',
      period: '1891–1964',
      categories: ['modern', 'social', 'rationalism'],
      description: 'Known for progressive themes and social reform in Tamil poetry.',
    },
  ]

  const { category, q } = req.query

  let results = poets

  if (category && typeof category === 'string' && category.toLowerCase() !== 'all') {
    const normalized = category.toLowerCase()
    results = results.filter(p => p.categories.some(c => c.toLowerCase() === normalized))
  }

  if (q && typeof q === 'string' && q.trim().length > 0) {
    const term = q.toLowerCase()
    results = results.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.englishName.toLowerCase().includes(term) ||
      p.period.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    )
  }

  return res.status(200).json({ count: results.length, items: results })
}