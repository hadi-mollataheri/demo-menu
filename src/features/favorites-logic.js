import menu from '../data/menu.json';
// Create a state for favorites with initial value of an empty array that holds favorite product IDs
let favorites = [];
// Create save function that saves the favorites state to localStorage
const save = () => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

// Create a validate function that it's job is that to check ID of the favorites state
// -> against ID of the menu's products, So if relative product is removed, The ID of that product in
// -> the favorites state too should be removed and save it.
const validate = () => {
  const productsIDs = new Set(menu.products.map((product) => product.id));
  const validFavorites = favorites.filter((object) =>
    productsIDs.has(object.id),
  );
  favorites = validFavorites;
};
// Create load function that run on modules load and  In general it keeps the favorite state
// checked and up to date with the one that saved to the localStorage
const load = () => {
  try {
    const savedFavorites = localStorage.getItem('favorites');
    // If there is no saved favorite state on localStorage, do nothing and go to the catch to start over(empty array)
    if (!savedFavorites) return;
    const parsedSaved_favorites = JSON.parse(savedFavorites);
    // If parsed saved favorites was not an array or it was corrupted do nothing and go the catch for reset
    if (!Array.isArray(parsedSaved_favorites)) return;
    favorites = parsedSaved_favorites;
    // Run validate() to check if any product have been removed and accordingly and save it
    validate();
    save();
  } catch {
    favorites = [];
  }
};
// Create a addToFavorites function that accepts product ID as a property
// -> and when runs checks the state if the ID is already in the state
// -> remove it from state and run save();
// -> otherwise adds that ID to the favorites state array and run save()
export const addToFavorites = (productID) => {
  const selectedObject = favorites.find((obj) => obj.id === productID);
  if (selectedObject) {
    let updatedFavorites = favorites.filter(
      (object) => object.id !== productID,
    );
    favorites = updatedFavorites;
    save();
  } else {
    favorites.push({ id: productID, like: false });
    save();
  }
};
//  Create getFavorites function
export const getFavorites = () => favorites.map((favObj) => favObj);
// Create toggleAndReturnLike function that toggles the clicked product like button like property and returns it
export const toggleAndReturnLike = (productId) => {
  const clickedFaveObj = favorites.find(
    (favObject) => favObject.id === productId,
  );
  if (clickedFaveObj) {
    clickedFaveObj.like = !clickedFaveObj.like;
    save();
    return clickedFaveObj.like;
  }
};

load();
