// Create a state for favorites with initial value of an empty array that holds favorite product IDs
let favorites = [];
console.log('favorites initial: ', favorites);
// Create save function that saves the favorites state to localStorage
const save = () => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

// Create load function that run on modules load and its job is that check ID of the favorites state
// -> against ID of the menu's products, So if relative product is removed, The ID of that product in
// -> the favorites state too should be removed and save it. In general it keeps the fav state up to date

// Create a addToFavorites function that accepts product ID as a property
// -> and when runs checks the state if the ID is already in the state
// -> remove it from state and run save();
// -> otherwise adds that ID to the favorites state array and run save()
const addToFavorites = (productID) => {
  const isItFavorite = favorites.includes(productID);
  if (isItFavorite) {
    let updatedFavorites = favorites.filter((id) => id !== productID);
    favorites = updatedFavorites;
    save();
  } else {
    favorites.push(productID);
    save();
  }
  console.log('favorites after running addToFavorites(): ', favorites);
};
addToFavorites('p1');
addToFavorites('p1');
addToFavorites('p2');
addToFavorites('p3');
