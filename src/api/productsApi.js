const productsUrl = import.meta.env.BASE_URL + 'products.json';

export async function getProducts({ signal } = {}) {
  const response = await fetch(productsUrl, { signal });

  if (!response.ok) {
    throw new Error('Каталог временно недоступен.');
  }

  const products = await response.json();
  if (!Array.isArray(products) || products.some(product => !isProduct(product))) {
    throw new Error('Сервер вернул некорректные данные каталога.');
  }

  return products;
}

export async function getProductById(productId, options) {
  const products = await getProducts(options);
  return products.find(product => String(product.id) === productId) ?? null;
}

function isProduct(product) {
  return product && Number.isSafeInteger(product.id)
    && typeof product.title === 'string' && typeof product.category === 'string'
    && Number.isFinite(product.price) && product.price >= 0
    && typeof product.isAvailable === 'boolean';
}
