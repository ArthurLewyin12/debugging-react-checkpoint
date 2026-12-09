import ProductCard from "./ProductCard";

function ProductList({ products, onAdd }) {
  return (
    <section>
      <h2 className="section-title">Products</h2>
      <div className="products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
