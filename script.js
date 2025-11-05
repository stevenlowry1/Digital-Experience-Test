const products = [
  {
    id: 1,
    name: 'Rosewood Arc Entry Door',
    type: 'Door',
    style: 'Midnight Manor',
    color: 'Espresso',
    description:
      'Statement entry crafted from sustainably harvested hardwood with beveled glass accents and bronze hardware.',
    image:
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    name: 'Seaside Casement Window',
    type: 'Window',
    style: 'Coastal Breeze',
    color: 'White',
    description:
      'Salt-air ready aluminum clad window with integrated screen system and triple-glazed efficiency.',
    image:
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    name: 'Oakland Craftsman Casing',
    type: 'Trim',
    style: 'Modern Farmstead',
    color: 'Natural Oak',
    description:
      'Solid wood trim with eased edges and subtle chamfer profiles designed for warm contemporary interiors.',
    image:
      'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    name: 'Lumière Pivot Door',
    type: 'Door',
    style: 'Urban Loft',
    color: 'Slate Gray',
    description:
      'Architectural pivot door in matte lacquer with diffused glass panels for natural light and privacy.',
    image:
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    name: 'Harbor View Picture Window',
    type: 'Window',
    style: 'Coastal Breeze',
    color: 'Natural Oak',
    description:
      'Expansive fixed window with narrow stile profile to maximize views while keeping interiors tranquil.',
    image:
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    name: 'Bungalow Crown Moulding',
    type: 'Trim',
    style: 'Urban Loft',
    color: 'White',
    description:
      'High-relief crown moulding featuring a modern step profile to transition walls and ceilings gracefully.',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 7,
    name: 'Mariner Sliding Patio Door',
    type: 'Door',
    style: 'Coastal Breeze',
    color: 'White',
    description:
      'Dual-track patio door with marine-grade rollers and anodized handles for breezy indoor-outdoor living.',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 8,
    name: 'Gallery Loft Mullion Window',
    type: 'Window',
    style: 'Urban Loft',
    color: 'Slate Gray',
    description:
      'Steel-look grille pattern with slim composite frame engineered for lofty open-concept homes.',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 9,
    name: 'Fieldstone Baseboard Set',
    type: 'Trim',
    style: 'Modern Farmstead',
    color: 'Espresso',
    description:
      'Pre-finished baseboard with inset reveal, designed to complement natural stone and reclaimed wood floors.',
    image:
      'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80',
  },
];

const productGrid = document.querySelector('#productGrid');
const emptyState = document.querySelector('#emptyState');
const filterForm = document.querySelector('#filterForm');

const renderProducts = (items) => {
  productGrid.innerHTML = items
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-card__image" style="background-image: url('${product.image}');">
            <span class="product-card__badge">${product.type}</span>
          </div>
          <div class="product-card__body">
            <h2 class="product-card__title">${product.name}</h2>
            <div class="product-card__meta">
              <span>${product.style}</span>
              <span>${product.color}</span>
            </div>
            <p class="product-card__description">${product.description}</p>
          </div>
        </article>
      `
    )
    .join('');
};

const getSelectedTypes = () =>
  Array.from(filterForm.querySelectorAll('input[name="type"]:checked')).map(
    (input) => input.value
  );

const handleFilterChange = () => {
  const selectedTypes = getSelectedTypes();
  const selectedStyle = filterForm.style.value;
  const selectedColor = filterForm.color.value;

  const filtered = products.filter((product) => {
    const matchesType = selectedTypes.includes(product.type);
    const matchesStyle = selectedStyle === 'all' || product.style === selectedStyle;
    const matchesColor = selectedColor === 'all' || product.color === selectedColor;

    return matchesType && matchesStyle && matchesColor;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  renderProducts(filtered);
};

filterForm.addEventListener('change', handleFilterChange);

renderProducts(products);
