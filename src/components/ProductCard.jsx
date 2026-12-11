import { Link } from 'react-router-dom';
import { money } from '../utils/productUtils.js';

export function ProductImage({ product, eager = false }) {
  return <img className="product-image" src={import.meta.env.BASE_URL + 'images/' + product.image + '-600.webp'}
    alt={product.alt} loading={eager ? 'eager' : 'lazy'} width="600" height="400" />;
}

export function FavoriteButton({ product, actions }) {
  const active = actions.favorites.includes(product.id);
  return (
    <button type="button" className="icon-button" aria-pressed={active}
      aria-label={active ? 'Убрать из избранного' : 'В избранное'}
      title={active ? 'Убрать из избранного' : 'В избранное'}
      onClick={() => actions.toggleFavorite(product.id)}>
      <span aria-hidden="true">{active ? '♥' : '♡'}</span>
    </button>
  );
}

export default function ProductCard({ product, actions }) {
  const href = '/catalog/' + product.id;
  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={href} aria-label={'Открыть товар «' + product.title + '»'}><ProductImage product={product} /></Link>
        <FavoriteButton product={product} actions={actions} />
      </div>
      <div className="product-copy">
        <div className="meta-row"><span>{product.category}</span><span className={product.isAvailable ? 'in-stock' : 'out-stock'}>
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </span></div>
        <h2><Link to={href}>{product.title}</Link></h2>
        <p>{product.description}</p>
        <div className="price-row"><strong>{money(product.price)}</strong><small>{product.unit}</small></div>
        <div className="actions">
          <Link className="button secondary" to={href}>Подробнее</Link>
          <button className="button" type="button" disabled={!product.isAvailable} onClick={() => actions.add(product)}>В корзину</button>
        </div>
      </div>
    </article>
  );
}
