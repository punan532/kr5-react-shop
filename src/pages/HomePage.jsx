import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList.jsx';
import RequestState from '../components/RequestState.jsx';

export default function HomePage({ request, actions }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>PunanovStore</h1>
          <p>Бутерброды, напитки и товары для хозяйства.</p>
          <Link className="button" to="/catalog">Открыть каталог <span aria-hidden="true">→</span></Link>
        </div>
        <img src={import.meta.env.BASE_URL + 'images/product1-600.webp'}
          width="600" height="400" alt="Бутерброд с ветчиной и сыром" />
      </section>
      <section className="featured">
        <div className="section-heading">
          <h2>Популярные товары</h2>
          <Link to="/catalog">Смотреть все →</Link>
        </div>
        {request.loading || request.error
          ? <RequestState request={request} />
          : <ProductList products={request.data.slice(0, 3)} actions={actions} />}
      </section>
    </>
  );
}
