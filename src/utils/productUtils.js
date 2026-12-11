const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 2,
});

export const money = value => rubles.format(value);

export function selectProducts(products, { query, category, sort, available }) {
  const term = query.trim().toLocaleLowerCase('ru');
  const result = products.filter(product =>
    product.title.toLocaleLowerCase('ru').includes(term)
    && (!category || product.category === category)
    && (!available || product.isAvailable));

  if (sort === 'price-asc') return result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') return result.sort((a, b) => b.price - a.price);
  if (sort === 'name') return result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return result;
}

export function cartTotals(lines) {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalCents = lines.reduce((sum, line) =>
    sum + Math.round(line.product.price * 100) * line.quantity, 0);
  const discountCents = count >= 3 ? Math.round(subtotalCents * 0.05) : 0;

  return {
    count,
    subtotal: subtotalCents / 100,
    discount: discountCents / 100,
    total: (subtotalCents - discountCents) / 100,
  };
}

export function readStored(key, fallback) {
  try {
    return JSON.parse(window.localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // При недоступном хранилище состояние действует до перезагрузки.
  }
}

export function readCart() {
  const cart = readStored('punanovstore-react-cart', {});
  if (!cart || typeof cart !== 'object' || Array.isArray(cart)) return {};
  return Object.fromEntries(Object.entries(cart).filter(([id, quantity]) =>
    /^[1-9]\d*$/.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 99));
}

export function readFavorites() {
  const favorites = readStored('punanovstore-react-favorites', []);
  if (!Array.isArray(favorites)) return [];
  return [...new Set(favorites.filter(id => Number.isSafeInteger(id) && id > 0))];
}
