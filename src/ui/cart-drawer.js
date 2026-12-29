import {
  getCart,
  addToCart,
  setQuantity,
  removeFromCart,
  getCartTotal,
} from '../features/cart';
import menu from '../data/menu.json';
import { formatPrice } from '../utils/format';
import minusSign from '../assets/images/minus2.png';
import plusSign from '../assets/images/plus2.png';
import closeIcon from '../assets/images/close.png';
import disposal from '../assets/images/disposal.png';
import { renderCheckout } from '../ui/checkout.js';

let showCart = false;
let showCheckout = true;
/* -----------------------------------CART RENDER FUNCTION---------------------------------------- */
export const renderCart = () => {
  const cart = getCart();
  const cartDrawer_div = document.getElementById('cart-drawer-container');
  cartDrawer_div.className = `${!showCart ? 'hidden' : ' block absolute top-50 min-w-[90vw] px-5 pt-12 min-h-[85vh]  bg-cyan-400 rounded-2xl py-10 flex flex-col justify-between'} `;
  /* ---------------------------------RESET & STOP RENDERING(EDGE CASE)------------------------------------------ */
  cartDrawer_div.innerHTML = null;
  /* ---------------------------------CART HEADER------------------------------------------ */
  const cartHeader = document.createElement('div');
  cartHeader.className =
    'flex justify-between items-center mb-15 border-b-3 pb-5';

  const cartTitle = document.createElement('p');
  cartTitle.textContent = 'سبد خرید';
  cartTitle.className = 'text-xl font-bold';

  const closeCartIcon = document.createElement('img');
  closeCartIcon.className = 'w-8 cursor-pointer';
  closeCartIcon.src = closeIcon;

  cartHeader.appendChild(cartTitle);
  cartHeader.appendChild(closeCartIcon);
  cartDrawer_div.appendChild(cartHeader);

  closeCartIcon.addEventListener('click', () => {
    showCart = false;
    renderCart();
  });
  /* -------------------------------------CART BODY-------------------------------------- */
  const cartIDs = new Set(cart.map((item) => item.productId));
  const cartProducts = menu.products.filter((product) =>
    cartIDs.has(product.id),
  );

  cartProducts.forEach((product) => {
    const cartItem = cart.find((item) => item.productId === product.id);

    const div = document.createElement('div');
    div.dataset.category = product.categoryId;
    div.className = 'mb-25  grid grid-cols-2';
    cartDrawer_div.appendChild(div);

    const image = document.createElement('img');
    image.src = product.image;
    image.className = 'w-30 h-30 mb-10 object-cover rounded';
    div.appendChild(image);

    const header_remove_container = document.createElement('div');
    header_remove_container.className = 'flex justify-between items-start';
    div.appendChild(header_remove_container);

    const h2 = document.createElement('h2');
    h2.textContent = product.nameFa;
    h2.className = 'font-bold text-lg';
    header_remove_container.appendChild(h2);

    const remove_button = document.createElement('button');
    remove_button.textContent = 'حذف';
    remove_button.className =
      'text-red-600 underline font-bold cursor-pointer ';
    remove_button.addEventListener('click', () => {
      removeFromCart(product.id);
      renderCart();
    });
    header_remove_container.appendChild(remove_button);

    const quantity_div = document.createElement('div');
    quantity_div.className = 'flex justify-between items-center w-28';

    const increase_button = document.createElement('img');
    increase_button.src = plusSign;
    increase_button.className = 'w-6.25 h-6.25 cursor-pointer';
    increase_button.addEventListener('click', () => {
      addToCart(product.id);
      renderCart();
    });

    const decrease_button = document.createElement('img');
    decrease_button.src = cartItem.quantity === 1 ? disposal : minusSign;
    decrease_button.className = 'w-6.25 h-6.25 cursor-pointer';
    decrease_button.addEventListener('click', () => {
      setQuantity(product.id, cartItem.quantity);
      renderCart();
    });
    // NOTICE: *If needed setQuantity is written a way that user can type the quantity. IN THAT CASE quantity_p should change with input.*
    const quantity_p = document.createElement('p');
    quantity_p.textContent = cartItem.quantity;
    quantity_p.className = 'font-bold text-lg';

    quantity_div.appendChild(increase_button);
    quantity_div.appendChild(quantity_p);
    quantity_div.appendChild(decrease_button);

    div.appendChild(quantity_div);

    const price_p = document.createElement('p');
    price_p.textContent = formatPrice(product.price * cartItem.quantity);
    price_p.className = 'font-semibold text- justify-self-end';
    div.appendChild(price_p);
  });
  /* -----------------------------------TOTAL PRICE---------------------------------------- */
  const total_div = document.createElement('div');
  total_div.className = 'flex justify-between font-bold text-xl';
  cartDrawer_div.appendChild(total_div);

  const totalPrice_text = document.createElement('p');
  totalPrice_text.textContent = ' مجموع قیمت:';
  total_div.appendChild(totalPrice_text);

  const totalPrice = document.createElement('p');
  totalPrice.textContent = `تومان ${getCartTotal()}`;
  total_div.appendChild(totalPrice);
  /* -----------------------------------PLACE AN ORDER---------------------------------------- */
  const placeOrder_button = document.createElement('button');
  placeOrder_button.textContent = 'مرحله بعد';
  placeOrder_button.className =
    'p-4 bg-amber-800 text-white align-middle mx-auto rounded-xl mt-8.5 cursor-pointer hover:bg-amber-700 active:bg-amber-800';
  placeOrder_button.addEventListener('click', () => {
    // showCheckout = !showCheckout;
    // renderCheckout(showCheckout);
  });
  cartDrawer_div.appendChild(placeOrder_button);
};

    renderCheckout(showCheckout);


/* -----------------------------------CART ICON---------------------------------------- */
const cartIcon = document.getElementById('shopping-cart-icon');
const handleCartIconClick = () => {
  showCart = true;
  renderCart();
};
cartIcon.addEventListener('click', handleCartIconClick);
