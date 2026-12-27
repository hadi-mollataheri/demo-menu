import { selectCategory } from '../utils/cat-selection.js';
import menu from '../data/menu.json';
import { createProductCards } from '../utils/create-product-cards.js';
import { return_available_products } from '../utils/availability-check.js';
import '../features/cart.js';
import { getFavorites } from '../features/favorites-logic.js';

let selected_cat_products_state = null;
// Create a toggle state that is responsible for products removal from favorites category and is passed
// throw renderProducts() to createProduct() utility
let isFavoritesCatClicked = false;

let productsDiv = document.getElementById('products');
const availabilityError = document.getElementById('availabilityError');
/*----------------------------------------------------------------------------------------*/
// TODO: when an item is removed from favorites by clicking it's fav button,it's rendered product from
// category tab should be removed too.
function renderCatTabs() {
  // Create a div container for categories.
  const cats_container_div = document.getElementById('cats-container');
  cats_container_div.innerHTML = '';
  availabilityError.textContent = '';
  checkbox.checked = false;
  const ul = document.createElement('ul');
  cats_container_div.appendChild(ul);
  ul.className = 'flex px-1.5 justify-between';

  const makeCatTab = (id, nameFa) => {
    const li = document.createElement('li');
    //  TODO: Create visually effect show witch item is selected with help of selected_cat_products_state.
    li.className = 'underline text-blue-800 cursor-pointer';
    li.textContent = nameFa;
    // Use custom data attribute(data-*) by using .dataset for setting the category on LIs instead of using id,
    // because later if we have couple of tha cat id code breaks caus we can't have several same id
    li.dataset.category = id;

    // Handle selected_cat_product_state for favorite to be shown when clicked on favorites cat button
    const handle_catSelection_click = () => {
      //  Clean the filter list option and re-create them so it won't be conflict with category selection
      filterSelect.value = '';
      // Update category state with all or new products array that it's list item has been clicked.
      if (id === 'all') {
        selected_cat_products_state = menu.products;
        // Toggle the isFavoritesCatClicked
        isFavoritesCatClicked = false;
      } else if (id === 'favorites') {
        isFavoritesCatClicked = true;
        const favorites = getFavorites(); // favorites:"[{"id":"p1","like":false}]"
        // If favorites array was empty, Show a message that favorites category is empty that runs
        // when favorites category tab is clicked
        if (favorites.length === 0 || favorites === undefined) {
          productsDiv.innerHTML = '';
          const emptyFav_p = document.createElement('p');
          emptyFav_p.textContent = 'محصولی یافت نشد!';
          productsDiv.appendChild(emptyFav_p);
          return;
        }

        const favoriteIDs = new Set(favorites.map((fav) => fav.id));
        selected_cat_products_state = menu.products.filter((product) =>
          favoriteIDs.has(product.id),
        );
      } else {
        // Toggle the isFavoritesCatClicked
        isFavoritesCatClicked = false;
        selected_cat_products_state = selectCategory(id, menu.products);
      }
      // Run render function with selected category products state.
      renderApp();
    };
    li.addEventListener('click', handle_catSelection_click);
    return li;
  };
  menu.categories.forEach((cat) =>
    ul.appendChild(makeCatTab(cat.id, cat.nameFa)),
  );
  ul.appendChild(makeCatTab('favorites', 'مورد‌علاقه'));
  ul.appendChild(makeCatTab('all', 'همه'));
}
/*----------------------------------------------------------------------------------------*/
// Create state for quick filtering(later type is gonna be array).
let qFilter_state = null;
// Get select element of the Q-filters
const filterSelect = document.getElementById('dropdown-options');
const filtersContainer = document.getElementById('filters');
// Listen for change event and update qFilter state
filterSelect.addEventListener('change', ({ target }) => {
  qFilter_state = selectCategory(target.value, menu.products);
  availabilityError.textContent = '';
  checkbox.checked = false;
  filtersContainer.className = 'text-black w-1/2';
  // Render filter related product
  renderProducts(qFilter_state);
});
// Reset select value when page re-loads
filterSelect.value = '';
/* AVAILABILITY CHECK */
const checkbox = document.querySelector('input#availability-check');
checkbox.checked = false;
// const justAvailable_state = checkbox.checked;
checkbox.addEventListener('click', (event) => {
  // console.log(event.target.checked);
  let filtered_available_products = null;
  if (filterSelect.value && checkbox.checked) {
    filtered_available_products = return_available_products(
      filterSelect.value,
      menu.products,
    );
    if (filtered_available_products.length > 0) {
      renderProducts(filtered_available_products);
    } else {
      productsDiv.innerHTML = '';
      availabilityError.textContent =
        'موجودی محصولی که انتخاب کرده‌اید به اتمام رسیده است. لطفا محصول دیگری انتخاب بفرمایید. ';
    }
  } else if (filterSelect.value && !checkbox.checked) {
    availabilityError.textContent = '';
    renderProducts(qFilter_state);
  } else {
    filtersContainer.className = 'text-red-600 w-1/2';
    checkbox.checked = false;
  }
});
/*----------------------------------------------------------------------------------------*/
// Get search input and clear button that will be sued for setting up search logic
const searchInput = document.getElementById('search');
const clearSearchButton = document.getElementById('clearSearch-button');
// Get the paragraph that shows error message when there is no search match
const notFound_searchError = document.getElementById('search-error');
// Show clear search input if there is user input value
clearSearchButton.hidden = searchInput.value ? false : true;
// Add handler for clear user search input button
clearSearchButton.addEventListener('click', () => {
  searchInput.value = '';
  notFound_searchError.textContent = '';
  clearSearchButton.hidden = true;
  renderProducts(menu.products);
});
/*----------------------------------------------------------------------------------------*/
const setupSearchListener = () => {
  // Create a timeoutID variable
  let timeoutID;
  // Create render error message for when there is no match for user input search
  const renderSearchError = () => {
    notFound_searchError.textContent = 'محصولی یافت نشد!';
  };
  searchInput.addEventListener('input', ({ target }) => {
    // Reset filterSelect.value  when a search runs
    filterSelect.value = '';
    // Clear timeoutID
    clearTimeout(timeoutID);
    // This part should have an 200ms delay
    timeoutID = setTimeout(() => {
      // Create user input variable
      let userInput = '';
      userInput = target.value.trim();
      // Empty search → fall back to category selection (or all)
      if (userInput === '') {
        selected_cat_products_state = null;
        notFound_searchError.textContent = '';
        availabilityError.textContent = '';
        checkbox.checked = false;
        clearSearchButton.hidden = true;
        renderProducts(menu.products);
        return;
      }
      // Non-empty query → search across all products, category is overridden
      selected_cat_products_state = null;
      clearSearchButton.hidden = false;
      availabilityError.textContent = '';
      checkbox.checked = false;
      const matches = menu.products.filter(
        (p) =>
          p.nameFa.includes(userInput) ||
          p.name.toLowerCase().includes(userInput.toLowerCase()),
      );
      // If search state was empty
      if (matches.length === 0) {
        // Render not found error message.
        renderSearchError();
        // Render all the product so consistency remain intact.
        renderProducts(menu.products);
      } else {
        // Otherwise reset the error message
        notFound_searchError.textContent = '';
        // Render products that have been matched with user input
        renderProducts(matches);
      }
    }, 200);
  });
};
setupSearchListener();

/*----------------------------------------------------------------------------------------*/
const renderProducts = (products) => {
  productsDiv.innerHTML = '';
  // Create and render a div container and other elements for all the products
  // when page first loaded without changing the category.
  products.forEach((product) => {
    const productDiv = createProductCards(product, isFavoritesCatClicked);
    // Append each product div to products div.
    productsDiv.appendChild(productDiv);
  });
};
/*----------------------------------------------------------------------------------------*/
export function renderApp(products) {
  renderCatTabs();
  renderProducts(selected_cat_products_state || products);
}
