export const selectProductsCount = (cart) => {
  return cart.products.reduce((acc, curr) => acc + curr.quantity, 0);
};

export const selectProductsTotalPrice = (cart) => {
  return cart.products.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0,
  );
};
