import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import products from "./products";
import "./App.css";

function App() {
  // the cart is a list of { id, name, price, quantity }
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    // Bug 4 fixed: we compared item.id with product.name, so the product was never found
    // and the same product was added again on a new line
    const existing = cart.find((item) => item.id === product.id);

    // Bug 3 fixed: before, the cart was changed with push() and "existing.quantity += 1",
    // then setCart(cart) received the same array, so React didn't re-render.
    // Now we always give setCart a new array.
    if (existing) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }]);
    }
  };

  const changeQuantity = (id, amount) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
        // Bug 6 fixed: the quantity could go to 0 and below, now the item is removed
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="app">
      {/* Bug 2 fixed: the prop was called cartCount here but Header reads "count" */}
      <Header count={cartCount} />
      <main className="layout">
        <ProductList products={products} onAdd={addToCart} />
        <Cart items={cart} onChangeQuantity={changeQuantity} />
      </main>
    </div>
  );
}

export default App;
