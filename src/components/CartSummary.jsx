import { money } from '../utils/productUtils.js';

export default function CartSummary({ totals, children }) {
  return (
    <aside className="panel summary">
      <h2>Сумма заказа</h2>
      <dl>
        <div><dt>Товары · {totals.count}</dt><dd>{money(totals.subtotal)}</dd></div>
        <div><dt>Скидка 5%</dt><dd>{money(totals.discount)}</dd></div>
        <div className="total"><dt>Итого</dt><dd>{money(totals.total)}</dd></div>
      </dl>
      {totals.count < 3 && <p>Скидка действует от трёх единиц товара.</p>}
      {children}
    </aside>
  );
}
