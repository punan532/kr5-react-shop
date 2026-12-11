export default function CatalogControls({ filters, categories, update }) {
  return (
    <div className="filters panel">
      <label className="filter-search">Поиск по названию
        <input type="search" value={filters.query} placeholder="Например, бутерброд"
          onChange={event => update('query', event.target.value)} />
      </label>
      <label>Категория
        <select value={filters.category} onChange={event => update('category', event.target.value)}>
          <option value="">Все категории</option>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select>
      </label>
      <label>Сортировка
        <select value={filters.sort} onChange={event => update('sort', event.target.value)}>
          <option value="">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </select>
      </label>
      <label className="check-label">
        <input type="checkbox" checked={filters.available}
          onChange={event => update('available', event.target.checked)} />
        Только в наличии
      </label>
    </div>
  );
}
