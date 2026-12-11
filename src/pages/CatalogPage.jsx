import { useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import RequestState from '../components/RequestState.jsx';
import { selectProducts } from '../utils/productUtils.js';

const defaults = { query: '', category: '', sort: '', available: false };
const perPage = 6;

export default function CatalogPage({ request, actions }) {
  const [filters, setFilters] = useState(defaults);
  const [page, setPage] = useState(1);

  function update(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
    setPage(1);
  }

  if (request.loading || request.error) {
    return <><h1>Каталог</h1><RequestState request={request} /></>;
  }

  const products = request.data;
  const categories = [...new Set(products.map(product => product.category))];
  const matches = selectProducts(products, filters);
  const pages = Math.ceil(matches.length / perPage);
  const currentPage = Math.min(page, Math.max(pages, 1));
  const visible = matches.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <>
      <h1>Каталог</h1>
      <CatalogControls filters={filters} categories={categories} update={update} />
      <p className="results-count" role="status">Найдено товаров: {matches.length}</p>
      {visible.length > 0 ? <ProductList products={visible} actions={actions} /> : (
        <section className="panel state">
          <h2>{products.length ? 'Ничего не найдено' : 'Каталог пока пуст'}</h2>
          {products.length > 0 && <button className="button secondary" type="button"
            onClick={() => { setFilters(defaults); setPage(1); }}>Сбросить фильтры</button>}
        </section>
      )}
      {pages > 1 && (
        <nav className="pagination" aria-label="Страницы каталога">
          <button type="button" className="button secondary" disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}>Назад</button>
          <span aria-live="polite">Страница {currentPage} из {pages}</span>
          <button type="button" className="button secondary" disabled={currentPage === pages}
            onClick={() => setPage(currentPage + 1)}>Далее</button>
        </nav>
      )}
    </>
  );
}
