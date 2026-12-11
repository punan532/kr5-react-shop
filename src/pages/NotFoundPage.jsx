import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="panel state">
      <h1>404. Страница не найдена</h1>
      <Link className="button" to="/">Вернуться на главную</Link>
    </section>
  );
}
