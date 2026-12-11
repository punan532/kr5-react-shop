import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { getProducts } from './api/productsApi.js';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { cartTotals, readCart, readFavorites, writeStored } from './utils/productUtils.js';
import { useRequest } from './utils/useRequest.js';

export default function App() {
  const request = useRequest(getProducts);
  const [cart, setCart] = useState(readCart);
  const [favorites, setFavorites] = useState(readFavorites);
  const [announcement, setAnnouncement] = useState('');
  const location = useLocation();
  const products = request.data ?? [];
  const lines = products.filter(product => product.isAvailable && cart[product.id])
    .map(product => ({ product, quantity: cart[product.id] }));
  const totals = cartTotals(lines);

  useEffect(() => writeStored('punanovstore-react-cart', cart), [cart]);
  useEffect(() => writeStored('punanovstore-react-favorites', favorites), [favorites]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  function changeQuantity(id, delta) {
    setCart(current => {
      const quantity = Math.min(99, (current[id] ?? 0) + delta);
      const next = { ...current };
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  }

  function remove(id) {
    setCart(current => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function add(product) {
    if (!product.isAvailable || cart[product.id] === 99) return;
    changeQuantity(product.id, 1);
    setAnnouncement('В корзине: ' + product.title + ', ' + ((cart[product.id] ?? 0) + 1));
  }

  function toggleFavorite(id) {
    setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  }

  const actions = { add, favorites, toggleFavorite };

  return (
    <>
      <a className="skip-link" href="#content" onClick={event => {
        event.preventDefault();
        document.getElementById('content').focus();
      }}>К содержанию</a>
      <Header cartCount={totals.count} />
      <p className="sr-only" role="status">{announcement}</p>
      <main className="shell main" id="content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage request={request} actions={actions} />} />
          <Route path="/catalog" element={<CatalogPage request={request} actions={actions} />} />
          <Route path="/catalog/:productId" element={<ProductPage actions={actions} />} />
          <Route path="/cart" element={<CartPage request={request} lines={lines} totals={totals} changeQuantity={changeQuantity} remove={remove} />} />
          <Route path="/order" element={<OrderPage key={location.search} request={request} lines={lines} totals={totals} clearCart={() => setCart({})} />} />
          <Route path="/favorites" element={<FavoritesPage request={request} actions={actions} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer"><div className="shell">PunanovStore · Учебный магазин</div></footer>
    </>
  );
}
