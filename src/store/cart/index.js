import { create } from "zustand";

const useCartStore = create((set) => ({
  products: [],
  addProduct: (payload) =>
    set((state) => {
      const productIsAlreadyInCart = state.products.some(
        (product) => product.id === payload.id,
      );

      if (!productIsAlreadyInCart) {
        return {
          products: [...state.products, { ...payload, quantity: 1 }],
        };
      }

      return {
        products: state.products.map((product) =>
          product.id === payload.id
            ? { ...product, quantity: product.quantity + 1 }
            : product,
        ),
      };
    }),
  removeProduct: (payload) =>
    set((state) => ({
      products: state.products.filter((product) => product.id !== payload),
    })),
  increaseProductQuantity: (payload) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === payload
          ? { ...product, quantity: product.quantity + 1 }
          : product,
      ),
    })),
  decreaseProductQuantity: (payload) =>
    set((state) => ({
      products: state.products
        .map((product) =>
          product.id === payload
            ? { ...product, quantity: product.quantity - 1 }
            : product,
        )
        .filter((product) => product.quantity > 0),
    })),
}));

export default useCartStore;
