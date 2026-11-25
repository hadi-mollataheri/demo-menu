// I want to write a function that is utility and
// when it is run it should return an array of products that their "available" property
// is true in menu.json but
// those product should be the ones that user selected via quick filter so
// this function takes a parameter and that should be the value of select element or
// even better the array the has all those elements that user choose via filter in render.js and
// products in menu.json
export const return_available_products = (qFilterValue, products) => {
  // compare parameters
  const filteredAvailableProducts = products.filter(
    (product) => product.categoryId === qFilterValue && product.available,
  );
  return filteredAvailableProducts;
};
