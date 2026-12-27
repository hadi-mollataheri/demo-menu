import { formatPrice } from '../utils/format';
import menu from '../data/menu.json';
import { addToCart } from '../features/cart';
import { renderCart } from '../ui/cart-drawer';
import heart from '../assets/images/heart.png';
import redHeart from '../assets/images/heart-red.png';
import {
  addToFavorites,
  toggleAndReturnLike,
  getFavorites,
} from '../features/favorites-logic.js';
/* -----------------------------------CREATE PRODUCT FUNCTION---------------------------------------- */
export const createProductCards = (product, isFavoritesCatClicked) => {
  /* -----------------------------------PRODUCT DIV---------------------------------------- */
  const div = document.createElement('div');
  div.dataset.category = product.categoryId;
  div.className =
    'product flex h-137.5 flex-col items-center justify-between bg-gray-200 rounded-xl px-2.5 py-5';
  /* -----------------------------------PRODUCT HEADER---------------------------------------- */
  const h2 = document.createElement('h2');
  h2.textContent = product.nameFa;
  h2.className = 'font-bold text-lg';
  div.appendChild(h2);
  /* -----------------------------------PRODUCT IMAGE---------------------------------------- */
  const image = document.createElement('img');
  image.src = product.image;
  image.className = 'w-64 h-64 object-cover rounded';
  div.appendChild(image);
  /* -----------------------------------PRODUCT DETAILS CONTAINER---------------------------------------- */
  const details_div = document.createElement('div');
  details_div.className = 'grid grid-cols-2  h-40 content-between items-center';
  div.appendChild(details_div);
  /* -----------------------------------PRODUCT DESCRIPTION---------------------------------------- */
  const description_p = document.createElement('p');
  description_p.textContent = product.description;
  details_div.appendChild(description_p);
  /* -----------------------------------PRODUCT FAVORITE SECTION---------------------------------------- */
  const favorite_img = document.createElement('img');
  const favorites = getFavorites();
  const favObj = favorites.find((favObj) => favObj.id === product.id);
  const isLiked = favObj ? favObj.like : false;
  favorite_img.src = isLiked ? redHeart : heart;
  favorite_img.id = product.id;
  favorite_img.setAttribute('aria-labelledby', 'Favorite');
  favorite_img.className = 'w-7 h-7 justify-self-end cursor-pointer';

  favorite_img.addEventListener('click', () => {
    addToFavorites(product.id);
    const selectedIMG = document.querySelector(`img#${product.id}`);
    const like = toggleAndReturnLike(product.id);
    selectedIMG.src = like ? redHeart : heart;
    // If favorites category tab is clicked
    if (isFavoritesCatClicked) {
      // Select the favorite object that it's product favorite icon is clicked
      const favorites = getFavorites();
      const favObj = favorites.find((favObj) => favObj.id === product.id);
      // If that favorite object was undefined or falsy
      if (!favObj) {
        const clickedFavProduct_div = document.querySelector(
          `div[data-category=${product.categoryId}]`,
        );
        // Remove it from the rendered product
        clickedFavProduct_div.innerHTML = '';
        clickedFavProduct_div.className = '';
      }
      // If favorites array was empty, Show a message that favorites category is empty that runs after
      // the removing a rendered product from favorites category products
      if (favorites.length === 0 || favorites === undefined) {
        const productsDiv = document.getElementById('products');
        productsDiv.innerHTML = '';
        const emptyFav_p = document.createElement('p');
        emptyFav_p.textContent = 'محصولی یافت نشد!';
        productsDiv.appendChild(emptyFav_p);
        return;
      }
    }
  });

  details_div.appendChild(favorite_img);
  /* -----------------------------------PRODUCT TAGS---------------------------------------- */
  product.tags.forEach((tag) => {
    const a = document.createElement('a');
    const category = menu.categories.find((c) => tag === c.nameFa);
    a.href = category ? `#${category.id}` : '#';
    a.textContent = tag;
    a.style.margin = '';
    a.style.color = 'blue';
    a.style.textDecoration = 'underline';
    // TODO: Replace above styles with tailwind style and make the tags inline so just content has pointer
    a.className = '';
    details_div.appendChild(a);
  });
  /* -----------------------------------PRODUCT AVAILABILITY---------------------------------------- */
  // Add availability.
  const availability_p = document.createElement('p');
  availability_p.textContent = product.available ? 'موجود' : 'ناموجود';
  availability_p.className = `justify-self-end ${product.available ? 'text-green-700' : 'text-red-600'}`;
  details_div.appendChild(availability_p);
  /* -----------------------------------PRODUCT ADD TO SHOPPING CART SECTION---------------------------------------- */
  // Add addToCartButton
  const addToCartButton = document.createElement('button');
  addToCartButton.textContent = 'افزودن به سبد خرید';
  addToCartButton.disabled = product.available ? false : true;
  addToCartButton.className = `cursor-pointer rounded bg-amber-600 w-37.5 h-9 pr-2.5  hover:bg-amber-500 active:bg-amber-600 text-white ${product.available ? '' : 'bg-gray-500 hover:bg-gray-500 active:bg-gray-500'}`;
  const handleAddToCart_button = () => {
    addToCart(product.id);
    renderCart();
  };
  addToCartButton.addEventListener('click', handleAddToCart_button);
  details_div.appendChild(addToCartButton);
  /* -----------------------------------PRODUCT PRICE---------------------------------------- */
  const price_p = document.createElement('p');
  price_p.textContent = formatPrice(product.price);
  price_p.className = 'justify-self-end';
  details_div.appendChild(price_p);
  /* -----------------------------------RETURN PRODUCT DIV---------------------------------------- */
  return div;
};
