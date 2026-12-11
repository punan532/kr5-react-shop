import { Link } from 'react-router-dom';
import CartSummary from '../components/CartSummary.jsx';
import RequestState from '../components/RequestState.jsx';
import { money } from '../utils/productUtils.js';

export default function CartPage({ request, lines, totals, changeQuantity, remove }) {
  return (
    <>
      <h1>Корзина</h1>
      {request.loading || request.error ? <RequestState request={request} /> : lines.length === 0 ? (
        <section className="panel state"><h2>В корзине пока пусто</h2>
          <Link className="button" to="/catalog">Перейти в каталог</Link>
        </section>
      ) : (
        <div className="cart-layout">
          <ul className="panel cart-lines">
            {lines.map(({ product, quantity }) => (
              <li className="cart-row" key={product.id}>
                <div>
                  <Link to={'/catalog/' + product.id}>{product.title}</Link>
                  <small>{money(product.price)} за упаковку</small>
                </div>
                <div className="stepper" aria-label={'Количество: ' + product.title}>
                  <button type="button" aria-label={'Уменьшить количество: ' + product.title}
                    onClick={() => changeQuantity(product.id, -1)}>−</button>
                  <output aria-label={'Количество: ' + product.title}>{quantity}</output>
                  <button type="button" aria-label={'Увеличить количество: ' + product.title}
                    disabled={quantity >= 99} onClick={() => changeQuantity(product.id, 1)}>+</button>
                </div>
                <strong>{money(product.price * quantity)}</strong>
                <button className="text-button" type="button" aria-label={'Удалить: ' + product.title} onClick={() => remove(product.id)}>Удалить</button>
              </li>
            ))}
          </ul>
          <CartSummary totals={totals}><Link className="button" to="/order?cart=1">Оформить заявку</Link></CartSummary>
        </div>
      )}
    </>
  );
}
