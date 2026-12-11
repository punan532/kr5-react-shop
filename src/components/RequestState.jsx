export default function RequestState({ request }) {
  if (request.error) {
    return (
      <section className="panel state" role="alert">
        <h2>Не удалось загрузить данные</h2>
        <p>{request.error.message}</p>
        <button className="button" type="button" onClick={request.retry}>Повторить загрузку</button>
      </section>
    );
  }
  return (
    <div className="panel state skeleton" role="status">
      <div aria-hidden="true" /><div aria-hidden="true" /><span>Загружаем товары…</span>
    </div>
  );
}
