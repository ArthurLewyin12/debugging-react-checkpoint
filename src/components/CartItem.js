import { Minus, Add } from "iconsax-reactjs";

function CartItem({ item, onChangeQuantity }) {
  return (
    <li className="cart-item">
      <div>
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="quantity">
        <button aria-label={`Remove one ${item.name}`} onClick={() => onChangeQuantity(item.id, -1)}>
          <Minus size={16} color="currentColor" />
        </button>
        <span>{item.quantity}</span>
        <button aria-label={`Add one ${item.name}`} onClick={() => onChangeQuantity(item.id, 1)}>
          <Add size={16} color="currentColor" />
        </button>
      </div>
    </li>
  );
}

export default CartItem;
