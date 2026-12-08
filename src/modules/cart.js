/* 
-No HTML in the module; it works with zero DOM elements present
-The data layer and the UI layer are different things, built in that order, tested independently.
-When all of those pass in the console, Task 10 is done, and then you move to Task 11 and build the button that calls addToCart()
 */

import menu from '../data/menu.json';

// Create a state variable that holds the cart: an array of {productId, quantity}: module-scoped: not exported directly: nothing outside of module can mutate it.
let cart = [];

// * Create validate() helper function probably inside load(): drop lines from cart, whose productId no longer exists
// Loop throw cart item's productIds and menu products ids
const validate = () => {
  const validatedCart = [];
  for (let i = 0; i < cart.length; i++) {
    for (let j = 0; j < menu.products.length; j++) {
      // If cart item productId was equal to menu product id
      if (cart[i].productId === menu.products[j].id) {
        // Add that cart item to new validated cart because it is present in the menu products
        validatedCart.push(cart[i]);
      }
    }
  }
  cart = validatedCart;
  save();
};

// * Create load() helper function: read, parse, validate against menu.json, return a clean cart- cart is restored from storage.
const load = () => {
  if (cart.length > 0) {
    validate();
    return localStorage.getItem('cart');
  } else {
    localStorage.removeItem('cart');
  }
};

// Create save() helper function: serialize and write to localStorage- Every mutation writes to localStorage under the namespaced key.
const save = () => {
  localStorage.setItem('cart', JSON.stringify(cart));
  const testStorage = null;
  const savedCart = JSON.parse(localStorage.getItem('cart'));
  console.log('savedCart: ', savedCart);
};

// Create addToCart(productId) function: increment quantity or add a new line to state. It return new cart.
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
  // Call save() to save new cart on localStorage
  save();
};

// Create setQuantity(productId, qty) function:
// This function handles 2 cases: 1- The user types a number directly in a quantity input field (e.g., types "5" instead of clicking + four times) and 2- The user clicks "−" repeatedly to go from 5 down to 2.
const setQuantity = (productId, qty) => {
  // Find the line in the cart whose productId matches. If no line exists, do nothing
  const itemIndex = cart.findIndex((item) => item.productId === productId);
  // Reject invalid input. If qty is negative, a non-integer, NaN, or not a number, do nothing and return
  if (qty < 0 || typeof qty !== 'number') {
    return;
  }
  // Set that line's quantity to exactly qty
  cart[itemIndex].quantity = qty;
  // Apply the quantity-0 rule. If qty === 0, remove the line entirely
  if (cart[itemIndex].quantity === 0) {
    cart.splice(itemIndex, 1);
  }
  if (cart.length > 0) {
    // If cart is not empty call save() so localStorage reflects the new quantity
    save();
    // Else if cart is empty remove cart from localStorage
  } else {
    localStorage.removeItem('cart');
  }
};

// Create removeFormCart(productId) function: delete the product line from state.
const removeFromCart = (productId) => {
  const itemIndex = cart.findIndex((item) => item.productId === productId);
  cart.splice(itemIndex, 1);
  save();
};

// Create clearCart() function: empty everything (useful for testing and for checkout success later).
const clearCart = () => {
  // Reset cart
  cart = [];
  // Remove cart from localStorage
  localStorage.removeItem('cart');
};

// Create getCart() function: returns the current cart (a copy, so callers can't mutate internal state).
const getCart = () => {
  const cartCopy = cart;
  console.log('cartCopy: ', cartCopy);
  return cartCopy;
};

// Create getCartCount() function: sum of quantities (for the badge)- returns sum of quantities, not number of lines.
const getCartCount = () => {
  // Create a total quantity accumulator variable
  let totalQuantity = 0;
  // Access the quantity of the cart items
  // If there is any item in the cart
  if (cart.length > 0) {
    // Loop throw the cart items and add each quantity of them to the accumulator
    cart.forEach((item) => {
      totalQuantity += item.quantity;
    });
  } else {
    console.warn('Cart is empty!, So There Is No Cart Count!');
    return;
  }
  // Return accumulator
  return totalQuantity;
};

// Create getCartTotal() function: sum of price × quantity (for the footer)- returns correct Toman sum, computed from menu.json prices.
const getCartTotal = () => {
  // Create an accumulator variable
  let total = 0;
  // Find every cart item's productId
  // Match evert cart item with the products of menu
  // Multiply the quantity of each item at price of that product and add it to the accumulator
  for (let i = 0; i < cart.length; i++) {
    for (let j = 0; j < menu.products.length; j++) {
      if (cart[i].productId === menu.products[j].id) {
        total += cart[i].quantity * menu.products[j].price;
      }
    }
  }
  return new Intl.NumberFormat('fa-IR').format(total);
};
