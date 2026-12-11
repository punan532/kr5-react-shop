import { Link, NavLink } from 'react-router-dom';

export default function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <Link className="brand" to="/" aria-label="PunanovStore, главная">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>PunanovStore</span>
        </Link>
        <nav className="nav" aria-label="Основная навигация">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <NavLink to="/order">Заявка</NavLink>
        </nav>
        <NavLink className="cart-link" to="/cart">
          Корзина <span>{cartCount}</span>
        </NavLink>
      </div>
    </header>
  );
}
