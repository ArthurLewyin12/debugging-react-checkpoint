import CartItem from "./CartItem";

function Cart({ items, onChangeQuantity }) {
  // Bug 1 fixed: reduce() had no start value, so it crashed when the cart was empty
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="cart">
      <h2 className="section-title">Your cart</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} onChangeQuantity={onChangeQuantity} />
            ))}
          </ul>
          <p className="total">
            <span>Total</span>
            {/* Bug 5 fixed: the total was shown like $6.2, now always with 2 decimals */}
            <strong>${total.toFixed(2)}</strong>
          </p>
        </>
      )}
    </aside>
  );
}

export default Cart;
