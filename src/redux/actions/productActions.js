import axiosInstance from '../../services/axiosInstance';

export const SET_PRODUCTS = 'SET_PRODUCTS';

// Action to set the fetched products into the Redux store
export const setProducts = (products) => ({
    type: SET_PRODUCTS,
    payload: products,
});

// Thunk to fetch products from the API
export const fetchProducts = () => async (dispatch) => {
    try {
        const response = await axiosInstance.get('/products');
        dispatch(setProducts(response.data)); // Dispatch products after fetching
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};
