/* 
-No HTML in the module; it works with zero DOM elements present
-The data layer and the UI layer are different things, built in that order, tested independently.
-When all of those pass in the console, Task 10 is done, and then you move to Task 11 and build the button that calls addToCart()
 */

// * Create a state variable that holds the cart: an array of {productId, quantity}: module-scoped: not exported directly: nothing outside of module can mutate it.
let cart = [];
// * Create load() helper function: read, parse, validate against menu.json, return a clean cart- cart is restored from storage.

// * Create validate(items) helper function probably inside load(): drop lines whose productId no longer exists

// * Create save() helper function: serialize and write to localStorage- Every mutation writes to localStorage under the namespaced key.
const save = () => {
  localStorage.setItem('cart', cart);
};
// * Create addToCart(productId) function: increment quantity or add a new line to state. It return new cart.
export const addToCart = (productId) => {
  // Check and find the already exiting item in the cart-USE find() so can have direct access to it on cart array
  const existing = cart.find((item) => item.productId === productId);
  // If there was an existing item
  if (existing) {
    // Increment the quantity of that item-DO NOT USE ++
    existing.quantity += 1;
  } else {
    // Otherwise add the new object with productId and quantity of one
    cart.push({ productId, quantity: 1 });
  }
  // Run save() to save new  cart on localStorage
  // save();
  console.log(cart);
};

// addToCart(1);
addToCart(2);
addToCart(2);

// * Create setQuantity(productId, qty) function: set to an exact number: specify later that a product should be removed from that cart when it's quantity is zero(removes the line (decide and implement this explicitly)).

// * Create removeFormCart(productId) function: delete the product line from state.

// * Create clearCart() function: empty everything (useful for testing and for checkout success later).

// * Create getCart() function: returns the current cart (a copy, so callers can't mutate internal state).

// * Create getCartCount() function: sum of quantities (for the badge)- returns sum of quantities, not number of lines.

// * Create getCartTotal() function: sum of price × quantity (for the footer)- returns correct Toman sum, computed from menu.json prices.
