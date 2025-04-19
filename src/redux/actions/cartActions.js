export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_CART_ITEM = 'UPDATE_CART_ITEM';

// Action for adding product to the cart
export const addToCart = (product) => ({
    type: ADD_TO_CART,
    payload: product,
});

// Action for removing product from the cart
export const removeFromCart = (productId) => ({
    type: REMOVE_FROM_CART,
    payload: productId,
});

// Action for updating quantity of a product in the cart
export const updateCartItem = (productId, quantity) => ({
    type: UPDATE_CART_ITEM,
    payload: { productId, quantity },
});
