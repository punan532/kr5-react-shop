import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList.jsx';
import RequestState from '../components/RequestState.jsx';

export default function FavoritesPage({ request, actions }) {
  const favorites = (request.data ?? []).filter(product => actions.favorites.includes(product.id));
  return (
    <>
      <h1>Избранное</h1>
      {request.loading || request.error ? <RequestState request={request} /> : favorites.length
        ? <ProductList products={favorites} actions={actions} />
        : <section className="panel state"><h2>Сохранённых товаров пока нет</h2>
            <Link className="button" to="/catalog">Перейти в каталог</Link>
          </section>}
    </>
  );
}
