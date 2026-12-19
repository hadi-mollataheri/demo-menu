import menu from '../data/menu.json';
// Create a state variable that holds the cart: an array of {productId, quantity}: module-scoped: not exported directly: nothing outside of module can mutate it.
let cart = [];

// Create validate() helper function probably inside load(): drop lines from cart, whose productId no longer exists
const validate = () => {
  // Create a valid uniq collection of menu products IDs using Set(), this will change array created by map() to a uniq collection: Set { 'p1', 'p2', 'p3' }
  const validIDs = new Set(menu.products.map((product) => product.id));
  // Create a new cleaned cart with items in it that only their ID is in the validIDs also
  const validatedCart = cart.filter((item) => validIDs.has(item.productId));
  // If anything change between the cart and validatedCart then run the save
  if (cart.length !== validatedCart.length) {
    cart = validatedCart;
    save();
  }
};

// Create load() helper function: load() runs once at module load : read the stored JSON, parse it, validate it against the menu, assign the result to cart, handle corrupt data.
// This function job is validation(change and bug handling) and later is gonna use online data so I use try...catch
const load = () => {
  try {
    // Handle and Read the stored JSON in the cart when page loads
    const rawCart = localStorage.getItem('cart');
    // If there is not a saved cart then do nothing and cart stays empty as we defined it. User did not add anything to the cart yet.
    if (!rawCart) return;

    // If there is saved cart, parse it
    const parsedCart = JSON.parse(rawCart);
    // If parsed cart is corrupted(not an legit array) return and do nothing because in above line error passed to catch and then cart got reset.
    if (!Array.isArray(parsedCart)) return;
    // If parsed array is correct, assign to the cart
    cart = parsedCart;
    // Validate the cart against the menu products so when page loads, if there is an item in the cart, items will be shown clean and valid.
    validate();
  } catch {
    // localStorage.getItem *throws* (storage disabled) or JSON.parse(raw) *throws* (corrupt JSON) -> start(reset) empty cart
    cart = [];
  }
};

// Create save() helper function: serialize and write to localStorage- Every mutation writes to localStorage under the namespaced key.
const save = () => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

// Create getCart() function: returns the current cart (a copy, so callers can't mutate internal state).
export const getCart = () => cart.map((item) => ({ ...item }));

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
export const setQuantity = (productId, qty) => {
  // Find the line in the cart whose productId matches. If no line exists, do nothing
  const itemIndex = cart.findIndex((item) => item.productId === productId);
  // Reject invalid input. If qty is negative, a non-integer, NaN, or not a number, do nothing and return
  if (qty < 0 || typeof qty !== 'number') {
    return;
  }
  // Set that line's quantity to exactly qty
  cart[itemIndex].quantity = qty;
  // If  the quantity of the item is not zero decrement one from it
  if (cart[itemIndex].quantity !== 0) {
    cart[itemIndex].quantity -= 1;
  }
  // If qty === 0, remove the line entirely. Apply the quantity-0 rule
  if (cart[itemIndex].quantity === 0) {
    cart.splice(itemIndex, 1);
  }
  // If cart is not empty call save() so localStorage reflects the new quantity
  if (cart.length > 0) {
    save();
    // Else if cart is empty remove cart from localStorage
  } else {
    localStorage.removeItem('cart');
  }
};

// Create removeFormCart(productId) function: delete the product line from state.
export const removeFromCart = (productId) => {
  const itemIndex = cart.findIndex((item) => item.productId === productId);
  cart.splice(itemIndex, 1);
  // If cart is not empty call save() so localStorage reflects the new quantity
  if (cart.length > 0) {
    save();
    // Else if cart is empty remove cart from localStorage
  } else {
    localStorage.removeItem('cart');
  }
};

// Create clearCart() function: empty everything (useful for testing and for checkout success later).
const clearCart = () => {
  // Reset cart
  cart = [];
  // Remove cart from localStorage
  localStorage.removeItem('cart');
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
export const getCartTotal = () => {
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

// run once, at module load
load();
