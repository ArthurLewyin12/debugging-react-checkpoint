# Checkpoint Debugging React - Corner shop

A small shop app made with React. You can add products to a cart, change the quantities and see the total.

The first version of the app had several bugs. I used the React Developer Tools (and the browser console) to find them, then I fixed them. This README explains each bug: what I saw, how I found it and how I fixed it. In the code, each fix has a comment `Bug X fixed`.

## Run the project

```bash
npm install
npm start
```

Then open http://localhost:3000

## The components

- `App` has the state: the cart (`useState`), and the functions `addToCart` and `changeQuantity`
- `Header` shows the name of the shop and the number of items in the cart (prop `count`)
- `ProductList` gets the products and shows a `ProductCard` for each one
- `ProductCard` shows one product with its photo, price and an "Add" button (props `product` and `onAdd`)
- `Cart` gets the cart items and shows a `CartItem` for each one, plus the total
- `CartItem` shows one line of the cart with the `-` and `+` buttons

## Setting up React Developer Tools

1. I installed the "React Developer Tools" extension from the Chrome Web Store
2. I started the app with `npm start` and opened the browser DevTools (F12)
3. Two new tabs appeared: **Components** (the component tree, with the props, state and hooks of the selected component) and **Profiler**
4. In the Components tab, I can click on a component to see its props and hooks on the right, and use the eye icon to find its HTML in the Elements tab

For the screenshots below, I used the same Components panel shown directly under the app (with `react-devtools-inline`, the package from the React team that puts DevTools inside a page), so the app and the panel are in the same picture. The screenshots of bugs 2 and 3 were taken on the version with the bugs.

## The debugging process

### Bug 1: the page is completely white

- What I saw: when the app starts, nothing is displayed
- How I found it: the Components tab was empty because the app crashed. The Console showed `TypeError: Reduce of empty array with no initial value` with `at Cart` in the error, so the problem was in the `Cart` component
- The cause: the total was calculated with `reduce()` without a start value. When the cart is empty, `reduce()` has nothing to start with and throws an error

```js
// before
const total = items.reduce((sum, item) => sum + item.price * item.quantity);
// after
const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
```

### Bug 2: the header shows " items" without a number

- What I saw: next to the cart icon there was only the word "items"
- How I found it: in the Components tab I selected `Header`. In the props panel there was `cartCount: 0`, but the component reads a prop called `count`, so `count` was undefined
- The cause: the prop had a different name in `App` and in `Header`

![Header selected in React DevTools: the props show cartCount: 0 while the page only shows "items"](screenshots/1-header-props.jpg)

```jsx
// before
<Header cartCount={cartCount} />
// after
<Header count={cartCount} />
```

### Bug 3: clicking "Add" does nothing

- What I saw: the cart stays empty when I click on "Add"
- How I found it: I selected `App` in the Components tab and looked at its hooks. After two clicks, the `State` hook already had 2 products inside, but the cart on the screen was still empty. So the data changed but React didn't re-render
- The cause: `addToCart` changed the array directly with `push()` (and `existing.quantity += 1`), then called `setCart(cart)` with the same array. React compares the old and the new state, sees the same array and doesn't re-render. The state must never be modified directly
- The fix: always give a new array to `setCart`, with the spread operator or `map()`

![App selected in React DevTools: the State hook has 2 products but the cart on the page is empty](screenshots/2-app-state.jpg)

On this screenshot we can also see bug 4: the two products in the state are both "Red apples" with `id: 1`.

```js
// before
if (existing) {
  existing.quantity += 1;
} else {
  cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
}
setCart(cart);

// after
if (existing) {
  setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)));
} else {
  setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }]);
}
```

### Bug 4: the same product appears on several lines

- What I saw: when I add the apples twice, there are two "Red apples" lines with a quantity of 1, instead of one line with 2
- How I found it: the Console showed the warning `Encountered two children with the same key, 1`. In the Components tab, under `Cart`, there were two `CartItem` with the same key `1`. So the product already in the cart was not found
- The cause: `find()` compared the id of the item with the name of the product (`item.id === product.name`), which is never true

```js
// before
const existing = cart.find((item) => item.id === product.name);
// after
const existing = cart.find((item) => item.id === product.id);
```

### Bug 5: the total is shown like "$6.2"

- What I saw: with a baguette and 2 apples, the total was `$6.2` instead of `$6.20`
- How I found it: in the Components tab, the props of `Cart` were correct, so the problem was only in how the total is displayed
- The fix: format the number with `toFixed(2)`, like the prices of the products

```jsx
<strong>${total.toFixed(2)}</strong>
```

### Bug 6: the quantity can go below zero

- What I saw: when I click on `-` several times, the quantity goes to 0, then -1, and the total goes down
- How I found it: I selected the `CartItem` in the Components tab and watched its `item` prop while clicking on `-`. The `quantity` went from 1 to 0 to -1 and the item stayed in the cart
- The fix: after changing the quantity, remove the items that have 0 left

```js
setCart(
  cart
    .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
    .filter((item) => item.quantity > 0)
);
```

## Checking that everything works

After the fixes I tested the app again:

- the page loads with the products and an empty cart
- the header shows the right number of items
- adding the same product twice gives one line with a quantity of 2
- the `-` button removes the product from the cart when the quantity reaches 0
- the total is right (for example 2 apples + 1 box of eggs = $7.80)
- no more errors or warnings in the console

![The fixed app: 3 items in the header, 2 apples on one line, the total is $6.20 and the State in DevTools matches the cart](screenshots/3-after-fix.jpg)

## What I learned

- The Console gives the name of the component where the app crashed
- With the Components tab I can see the real props and state of each component, which helps to see if the problem is in the data or in the display
- If the state in DevTools is right but the screen is not updated, the state was probably modified directly instead of being replaced
- When a prop is undefined, the first thing to check is the name of the prop in the parent and in the child

## Photo credits

The product photos come from Wikimedia Commons:

- Red Apple by Abhijit Tembhekar (CC BY 2.0)
- Bread breakfast baguette sliced, Pixel.la Free Stock Photos (CC0)
- A Bunch of Bananas displayed by a roadside seller by Samsule2 (CC BY-SA 4.0)
- 6-Pack Chicken Eggs by Evan-Amos (public domain)
- Roasted coffee beans by MarkSweep (public domain)
