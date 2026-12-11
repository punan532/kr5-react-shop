import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, actions }) {
  return (
    <div className="product-grid">
      {products.map(product => <ProductCard key={product.id} product={product} actions={actions} />)}
    </div>
  );
}
