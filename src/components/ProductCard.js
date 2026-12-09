import { Add } from "iconsax-reactjs";

function ProductCard({ product, onAdd }) {
  return (
    <article className="product">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-unit">{product.unit}</p>
        <div className="product-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <button className="add-button" onClick={() => onAdd(product)}>
            <Add size={18} color="currentColor" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
