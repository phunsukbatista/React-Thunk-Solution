import { combineReducers } from 'redux';
import cartReducer from './cartReducer';
import productReducer from './productReducer';

// Combine the cart and product reducers
const rootReducer = combineReducers({
    cart: cartReducer,
    products: productReducer,
});

export default rootReducer;
