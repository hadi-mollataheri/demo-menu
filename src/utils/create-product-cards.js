import { formatPrice } from '../utils/format';
import menu from '../data/menu.json';
import { addToCart } from '../features/cart';
import { renderCart } from '../ui/cart-drawer';

export const createProductCards = (product) => {
  // Product div.
  const div = document.createElement('div');
  div.dataset.category = product.categoryId;
  div.className =
    'product flex h-137.5 flex-col items-center justify-between bg-gray-200 rounded-xl p-2.5';

  const h2 = document.createElement('h2');
  h2.textContent = product.nameFa;
  h2.className = 'font-bold text-lg';
  div.appendChild(h2);

  const image = document.createElement('img');
  image.src = product.image;
  image.className = 'w-64 h-64 object-cover rounded';
  div.appendChild(image);

  const description_p = document.createElement('p');
  description_p.textContent = product.description;
  div.appendChild(description_p);

  const price_p = document.createElement('p');
  price_p.textContent = formatPrice(product.price);
  div.appendChild(price_p);

  product.tags.forEach((tag) => {
    const a = document.createElement('a');
    const category = menu.categories.find((c) => tag === c.nameFa);
    a.href = category ? `#${category.id}` : '#';
    a.textContent = tag;

    a.style.margin = '';
    a.style.color = 'blue';
    a.style.textDecoration = 'underline';
    // TODO: Replace above styles with tailwind style
    a.className = '';
    div.appendChild(a);
  });

  // Add availability.
  const availability_p = document.createElement('p');
  availability_p.textContent = product.available ? 'موجود' : 'ناموجود';
  availability_p.className = `${product.available ? 'text-green-700' : 'text-red-600'}`;
  div.appendChild(availability_p);

  // Add addToCartButton
  const addToCartButton = document.createElement('button');
  addToCartButton.textContent = 'افزودن به سبد خرید';
  addToCartButton.disabled = product.available ? false : true;
  addToCartButton.className = `cursor-pointer rounded bg-amber-600 p-2 hover:bg-amber-500 active:bg-amber-600 text-white ${product.available ? '' : 'bg-gray-500 hover:bg-gray-500 active:bg-gray-500'}`;
  const handleAddToCart_button = () => {
    addToCart(product.id);
    renderCart();
  };
  addToCartButton.addEventListener('click', handleAddToCart_button);
  div.appendChild(addToCartButton);

  return div;
};
