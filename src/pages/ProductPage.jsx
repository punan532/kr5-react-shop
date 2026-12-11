import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import { FavoriteButton, ProductImage } from '../components/ProductCard.jsx';
import RequestState from '../components/RequestState.jsx';
import { money } from '../utils/productUtils.js';
import { useRequest } from '../utils/useRequest.js';

export default function ProductPage({ actions }) {
  const { productId } = useParams();
  const load = useCallback(options => getProductById(productId, options), [productId]);
  const request = useRequest(load);
  const product = request.data;

  return (
    <>
      <Link className="back-link" to="/catalog">← Назад в каталог</Link>
      {request.loading || request.error ? <RequestState request={request} /> : product ? (
        <article className="panel product-detail">
          <div className="product-media">
            <ProductImage product={product} eager />
            <FavoriteButton product={product} actions={actions} />
          </div>
          <div className="detail-copy">
            <div className="meta-row"><span>{product.category}</span><span className={product.isAvailable ? 'in-stock' : 'out-stock'}>
              {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </span></div>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <dl className="detail-spec"><dt>Комплектация</dt><dd>{product.unit}</dd></dl>
            <div className="price-row"><strong>{money(product.price)}</strong></div>
            <div className="actions">
              <button className="button" type="button" disabled={!product.isAvailable}
                onClick={() => actions.add(product)}>В корзину</button>
              <Link className="button secondary" to={'/order?product=' + product.id}>Оставить заявку</Link>
            </div>
          </div>
        </article>
      ) : <section className="panel state"><h1>Товар не найден</h1><p>Проверьте адрес или выберите товар в каталоге.</p></section>}
    </>
  );
}
