import { ShoppingCart } from "iconsax-reactjs";

function Header({ count }) {
  return (
    <header className="header">
      <div>
        <h1 className="logo">Corner shop</h1>
        <p className="tagline">Fresh products from the neighbourhood</p>
      </div>
      <div className="cart-count">
        <ShoppingCart size={22} color="currentColor" />
        <span>
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>
    </header>
  );
}

export default Header;
