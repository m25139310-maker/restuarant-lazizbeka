export const CATEGORIES = [
  { id: 'all', name: 'All Menu', slug: 'all', description: 'Explore the complete AROMA ROYALE culinary collection.' },
  { id: 'Coffee', name: 'Coffee', slug: 'coffee', description: 'Single-origin specialty espresso & signature barista creations.' },
  { id: 'Tea', name: 'Tea', slug: 'tea', description: 'Artisanal loose-leaf infusions, botanical blends & ceremonial matcha.' },
  { id: 'Fresh Drinks', name: 'Fresh Drinks', slug: 'fresh-drinks', description: 'Cold-pressed juices, botanical mocktails & sparkling refreshers.' },
  { id: 'Breakfast', name: 'Breakfast', slug: 'breakfast', description: 'Elevated morning plates served with artisanal sourdough & pastries.' },
  { id: 'Burgers', name: 'Burgers', slug: 'burgers', description: 'Hand-crafted brioche gourmet burgers with aged cheeses & house sauces.' },
  { id: 'Pizza', name: 'Pizza', slug: 'pizza', description: '48-hour fermented Neapolitan-style wood-fired sourdough pizzas.' },
  { id: 'Pasta', name: 'Pasta', slug: 'pasta', description: 'Fresh bronze-die pasta finished with truffle, saffron & slow-simmered sauces.' },
  { id: 'Main Courses', name: 'Main Courses', slug: 'main-courses', description: 'Chef-curated signature entrees crafted from prime cuts & seasonal produce.' },
  { id: 'Salads', name: 'Salads', slug: 'salads', description: 'Crisp organic greens, artisanal cheeses & cold-pressed dressings.' },
  { id: 'Desserts', name: 'Desserts', slug: 'desserts', description: 'Fine French-inspired patisserie plated to perfection.' },
  { id: 'Cakes', name: 'Cakes', slug: 'cakes', description: 'Signature layered tortes & velvet cakes crafted daily by our pastry chef.' }
];

export const formatUZS = (amount) => {
  const num = Number(amount) || 0;
  return `${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
};
