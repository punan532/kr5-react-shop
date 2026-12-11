import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { prepareOrder } from '../api/orderApi.js';
import CartSummary from '../components/CartSummary.jsx';
import FormField from '../components/FormField.jsx';
import RequestState from '../components/RequestState.jsx';
import { validateOrder } from '../utils/formValidation.js';
import { money } from '../utils/productUtils.js';

const empty = { name: '', email: '', phone: '', topic: '', comment: '', consent: false };

export default function OrderPage(props) {
  if (props.request.loading || props.request.error) {
    return <><h1>Заявка</h1><RequestState request={props.request} /></>;
  }
  return <OrderForm {...props} />;
}

function OrderForm({ request, lines, totals, clearCart }) {
  const [params] = useSearchParams();
  const product = request.data.find(item => String(item.id) === params.get('product'));
  const initialTopic = params.has('cart') && lines.length ? 'cart' : product ? String(product.id) : '';
  const [form, setForm] = useState({ ...empty, topic: initialTopic });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState('');
  const [receipt, setReceipt] = useState(null);

  const choices = [
    { value: 'question', label: 'Вопрос о магазине' },
    ...request.data.map(item => ({ value: String(item.id), label: item.title, price: item.price })),
    ...(lines.length ? [{ value: 'cart', label: 'Товары из корзины', price: totals.total }] : []),
  ];
  const selected = choices.find(choice => choice.value === form.topic);

  function input(event) {
    const { name, type, value, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors(current => ({ ...current, [name]: undefined }));
    setReceipt(null);
    setFailure('');
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const controls = event.currentTarget.elements;
    const found = validateOrder(form, choices);
    setErrors(found);

    if (Object.keys(found).length) {
      controls.namedItem(Object.keys(found)[0])?.focus();
      return;
    }

    setFailure('');
    setSending(true);
    try {
      const result = await prepareOrder({
        name: form.name.trim(),
        topic: selected.label,
        total: selected.price ?? null,
      });
      setReceipt(result);
      setForm({ ...empty });
      if (form.topic === 'cart') clearCart();
    } catch {
      setFailure('Не удалось подготовить заявку. Повторите отправку.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <h1>Заявка</h1>
      <div className="order-layout">
        <form className="panel order-form" onSubmit={submit} noValidate>
          <fieldset disabled={sending}>
            <div className="fields">
              <FormField name="name" label="Имя" error={errors.name}>
                <input value={form.name} onChange={input} autoComplete="name" maxLength={80} required />
              </FormField>
              <FormField name="email" label="E-mail" error={errors.email}>
                <input type="email" value={form.email} onChange={input} autoComplete="email" required />
              </FormField>
              <FormField name="phone" label="Телефон" error={errors.phone}>
                <input type="tel" value={form.phone} onChange={input} autoComplete="tel" placeholder="+7 (___) ___-__-__" required />
              </FormField>
              <FormField name="topic" label="Товар или тема" error={errors.topic}>
                <select value={form.topic} onChange={input} required>
                  <option value="">Выберите тему</option>
                  {choices.map(choice => <option key={choice.value} value={choice.value}>{choice.label}</option>)}
                </select>
              </FormField>
            </div>
            <FormField name="comment" label="Комментарий" error={errors.comment}>
              <textarea value={form.comment} onChange={input} rows={4} maxLength={500} />
            </FormField>
            <label className="check-label" htmlFor="consent">
              <input id="consent" name="consent" type="checkbox" checked={form.consent} onChange={input}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? 'consent-error' : undefined} required />
              Согласен на обработку данных
            </label>
            {errors.consent && <p className="field-error" id="consent-error">{errors.consent}</p>}
            <button className="button" type="submit">{sending ? 'Подготавливаем…' : 'Отправить заявку'}</button>
          </fieldset>
          {failure && <p className="field-error form-result" role="alert">{failure}</p>}
          {receipt && <div className="success form-result" role="status">
            <strong>{receipt.name}, заявка {receipt.reference} успешно подготовлена.</strong>
            <p>{receipt.topic}{receipt.total === null ? '' : ' · ' + money(receipt.total)}</p>
            <Link to="/catalog">Вернуться в каталог</Link>
          </div>}
        </form>
        {form.topic === 'cart' ? <CartSummary totals={totals} /> : selected && selected.price !== undefined ? (
          <aside className="panel summary"><h2>{selected.label}</h2><strong>{money(selected.price)}</strong></aside>
        ) : null}
      </div>
    </>
  );
}
